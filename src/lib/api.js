// The address of the restaurant server (set in .env.local)
export const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

// Sends a request to the server and returns the "data" part of the answer.
// If something goes wrong it throws an Error with a message we can show.
async function request(method, path, body) {
  let result;

  try {
    const response = await fetch(API_URL + path, {
      method,
      headers: body ? { "Content-Type": "application/json" } : undefined,
      body: body ? JSON.stringify(body) : undefined,
    });
    result = await response.json();
  } catch {
    throw new Error("Cannot reach the server. Please try again.");
  }

  if (!result.success) {
    // The server sends a list of problems in "errors" when validation fails
    const problem = result.errors?.[0];
    if (problem) {
      const field = problem.path.join(".").replaceAll("_", " ");
      throw new Error(field ? `${field}: ${problem.message}` : problem.message);
    }
    throw new Error(result.message);
  }

  return result.data;
}

export const getData = (path) => request("GET", path);
export const postData = (path, body) => request("POST", path, body);
export const patchData = (path, body) => request("PATCH", path, body);
export const deleteData = (path) => request("DELETE", path);
