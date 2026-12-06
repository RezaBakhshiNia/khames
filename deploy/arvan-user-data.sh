#!/bin/bash
# Paste this entire file into the VPS startup / user-data script field.
# Target: fresh Ubuntu 26.x. Runs unattended as root; no local files needed.
set -Eeuo pipefail
export PATH=/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin
[[ $EUID -eq 0 ]] || { echo 'Run as root.' >&2; exit 1; }

if [[ "${1:-}" == --check ]]; then
  nginx -t
  systemctl is-active --quiet nginx
  systemctl is-enabled --quiet pm2-etekaf
  test -w /srv/etekaf/data
  runuser -u etekaf -- /bin/bash -c '
    set -e
    export NVM_DIR="$HOME/.nvm"
    . "$NVM_DIR/nvm.sh"
    nvm use 22 >/dev/null
    node -e '\''if (process.versions.node.split(".")[0] !== "22") process.exit(1)'\''
    node --version
    npm --version
    pm2 --version
    test -w /srv/etekaf/data
  '
  echo 'Environment checks passed. Deploy the project to verify the application.'
  exit 0
fi
[[ $# -eq 0 ]] || { echo 'Usage: bash arvan-user-data.sh [--check]' >&2; exit 1; }

exec > >(tee -a /var/log/etekaf-bootstrap.log) 2>&1
trap 'echo "FAILED at line $LINENO. See /var/log/etekaf-bootstrap.log" >&2' ERR
. /etc/os-release
[[ "$ID" == ubuntu && "$VERSION_ID" == 26.* ]] || {
  echo 'Expected Ubuntu 26.x; choose the matching server image.' >&2
  exit 1
}

export DEBIAN_FRONTEND=noninteractive
apt-get -o DPkg::Lock::Timeout=300 -o Acquire::Retries=3 update
apt-get -o DPkg::Lock::Timeout=300 -o Acquire::Retries=3 install -y \
  ca-certificates curl git build-essential nginx

if ! id etekaf >/dev/null 2>&1; then
  useradd --create-home --shell /bin/bash etekaf
fi
[[ "$(getent passwd etekaf | cut -d: -f6)" == /home/etekaf ]] || {
  echo 'Existing etekaf user has an unexpected home directory.' >&2
  exit 1
}
install -d -o etekaf -g "$(id -gn etekaf)" -m 0750 \
  /srv/etekaf /srv/etekaf/data /srv/etekaf/data/uploads

runuser -u etekaf -- /bin/bash <<'NODE_SETUP'
set -Ee -o pipefail
export NVM_DIR="$HOME/.nvm"
installer=$(mktemp)
trap 'rm -f "$installer"' EXIT
curl --fail --silent --show-error --location --retry 3 --connect-timeout 30 \
  https://raw.githubusercontent.com/nvm-sh/nvm/v0.41.0/install.sh -o "$installer"
bash "$installer"
. "$NVM_DIR/nvm.sh"
nvm install 22
nvm alias default 22
nvm use 22
npm install --global pm2
# Preserve any saved application list if the script is run again.
if [[ ! -f "$HOME/.pm2/dump.pm2" ]]; then
  pm2 save --force
fi
NODE_SETUP

# PM2's generated unit must know the NVM-managed Node.js binary location.
node_bin=$(runuser -u etekaf -- /bin/bash -c '
  export NVM_DIR="$HOME/.nvm"
  . "$NVM_DIR/nvm.sh" --no-use
  nvm which 22
')
node_dir=$(dirname "$node_bin")
env PATH="$node_dir:$PATH" "$node_dir/pm2" startup systemd \
  -u etekaf --hp /home/etekaf

cat > /etc/nginx/sites-available/etekaf <<'NGINX'
server {
    listen 80 default_server;
    listen [::]:80 default_server;
    server_name khamesaleaba.ir www.khamesaleaba.ir;
    server_tokens off;
    # The application accepts receipt uploads up to 5 MiB plus form fields.
    client_max_body_size 10m;

    location / {
        proxy_pass http://127.0.0.1:8585;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_set_header Connection "";
        proxy_buffering off;
    }
}
NGINX
rm -f /etc/nginx/sites-enabled/default
ln -sfn /etc/nginx/sites-available/etekaf /etc/nginx/sites-enabled/etekaf
nginx -t
systemctl enable --now nginx
systemctl reload nginx

cat <<'DONE'
READY: NVM, Node.js 22, npm, PM2, Git, build tools, Nginx.
App user: etekaf | Project directory: /srv/etekaf
HTTP port 80 proxies to 127.0.0.1:8585. Until deployment, HTTP 502 is expected.

After transferring the project with ownership etekaf into /srv/etekaf:
  sudo -iu etekaf
  cd /srv/etekaf
  nvm use 22
  cp -n .env.example .env.local
  chmod 600 .env.local
  nano .env.local
  # Set ADMIN_PASSWORD and a long random SESSION_SECRET before building.
  npm ci
  npm run build
  pm2 start ecosystem.config.js
  pm2 save

Back up /srv/etekaf/data: it contains registrations and uploaded receipts.
Allow inbound TCP 80 in the provider/host firewall. Keep 8585 private.
Domain: khamesaleaba.ir (and www.khamesaleaba.ir).
Point both DNS names to the server's public IPv4 address before enabling HTTPS.
HTTPS must be enabled after DNS resolves; it is not issued during first boot.
SSH and firewall settings were not changed.
DONE
