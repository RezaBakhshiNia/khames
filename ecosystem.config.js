module.exports = {
  apps: [
    {
      name: "etekaf",
      script: "npm",
      args: "start",
      cwd: __dirname,
      autorestart: true,
      max_memory_restart: "400M",
      env: { NODE_ENV: "production" },
    },
  ],
};
