import { useEffect, useRef } from "react";

// Next.js only hides a page that you leave, so its messages would still be there
// when you come back. This runs "clear" at the moment somebody leaves the page.
export function useOnLeave(clear) {
  const latest = useRef(clear);

  useEffect(() => {
    latest.current = clear;
  });
  useEffect(() => () => latest.current(), []);
}
