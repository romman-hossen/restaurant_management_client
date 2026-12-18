import { clearSession, readSession } from "@/lib/session";
import { t } from "@/lib/text";

// The address of the restaurant server (set in .env.local)
export const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

// Sent after every change, so the counters in the dashboard can count again
export const DATA_CHANGED = "data-changed";

// Sends a request to the server and returns the "data" part of the answer.
// If something goes wrong it throws an Error with a message we can show.
async function request(method, path, body) {
  const token = readSession()?.token;
  let response;
  let result;

  try {
    response = await fetch(API_URL + path, {
      method,
      headers: {
        ...(body && { "Content-Type": "application/json" }),
        ...(token && { Authorization: `Bearer ${token}` }),
      },
      body: body ? JSON.stringify(body) : undefined,
    });
    result = await response.json();
  } catch {
    throw new Error("Cannot reach the server. Please try again.");
  }

  if (!result.success) {
    // The login ran out. A wrong password at the login form is also a 401,
    // but that one has nothing to do with the saved login.
    const ranOut = response.status === 401 && path !== "/auth/login";
    if (ranOut && token && token === readSession()?.token) clearSession();

    // The server sends a list of problems in "errors" when validation fails
    const problem = result.errors?.[0];
    if (problem) {
      const field = problem.path.join(".").replaceAll("_", " ");
      throw new Error(field ? `${t(field)}: ${t(problem.message)}` : problem.message);
    }
    throw new Error(result.message);
  }

  if (method !== "GET") window.dispatchEvent(new Event(DATA_CHANGED));
  return result.data;
}

export const getData = (path) => request("GET", path);
export const postData = (path, body) => request("POST", path, body);
export const putData = (path, body) => request("PUT", path, body);
export const patchData = (path, body) => request("PATCH", path, body);
export const deleteData = (path) => request("DELETE", path);
