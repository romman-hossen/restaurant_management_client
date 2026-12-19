import { jwtClient } from "better-auth/client/plugins";
import { createAuthClient } from "better-auth/react";

// Talks to /api/auth on this website
export const authClient = createAuthClient({ plugins: [jwtClient()] });

// Better Auth answers { data, error }. This gives the data, or throws an Error
// with a message we can show.
export async function ask(request) {
  const { data, error } = await request;
  if (error) throw new Error(error.message || "Cannot reach the server. Please try again.");
  return data;
}
