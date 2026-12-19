import { getAuth, missingEnv } from "@/lib/auth";

// Better Auth answers everything under /api/auth: login, sign up, logout, token
async function handler(request) {
  const missing = missingEnv();
  if (missing.length > 0) {
    return Response.json(
      { message: `Not set on the website: ${missing.join(", ")}` },
      { status: 503 },
    );
  }
  if (process.env.VERCEL && process.env.BETTER_AUTH_URL.includes("localhost")) {
    return Response.json(
      { message: "BETTER_AUTH_URL is still localhost. Use the address of this website." },
      { status: 503 },
    );
  }
  return getAuth().handler(request);
}

export { handler as GET, handler as POST };
