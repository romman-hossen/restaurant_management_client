"use client";

import { useEffect } from "react";

// Calls reload() again and again, each time "ms" after the last answer arrived.
export function usePolling(reload, ms) {
  useEffect(() => {
    let timer;
    let stopped = false;
    const poll = async () => {
      await reload();
      if (!stopped) timer = setTimeout(poll, ms);
    };
    timer = setTimeout(poll, ms);

    return () => {
      stopped = true;
      clearTimeout(timer);
    };
  }, [reload, ms]);
}
