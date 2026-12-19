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
  return getAuth().handler(request);
}

export { handler as GET, handler as POST };
