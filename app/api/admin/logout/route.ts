export async function POST() {
  return new Response(null, { status: 303, headers: { Location: "/admin", "Set-Cookie": "admin=; HttpOnly; Path=/; Max-Age=0" } });
}
