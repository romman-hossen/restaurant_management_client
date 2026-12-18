// Where to go after logging in: back to the page that asked for it, else the
// dashboard for an admin and the home page for everybody else.
export function afterLogin(user) {
  const next = new URLSearchParams(window.location.search).get("next");
  // Only a page of this website, never a link to another one
  if (next?.startsWith("/") && URL.canParse(next, window.location.origin)) {
    const { origin, pathname, search } = new URL(next, window.location.origin);
    if (origin === window.location.origin) return pathname + search;
  }
  return user.role === "admin" ? "/admin/dashboard" : "/";
}
