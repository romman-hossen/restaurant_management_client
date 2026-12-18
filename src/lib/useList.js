"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { getData } from "@/lib/api";

// Loads a list from the server. Call reload() after adding or deleting something.
export function useList(path) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const latest = useRef(0); // only the newest request may change the screen

  const reload = useCallback(() => {
    const request = ++latest.current;

    return getData(path)
      .then((data) => {
        if (request !== latest.current) return;
        setItems(data);
        setError("");
      })
      .catch((err) => {
        if (request === latest.current) setError(err.message);
      })
      .finally(() => {
        if (request === latest.current) setLoading(false);
      });
  }, [path]);

  useEffect(() => {
    reload();
  }, [reload]);

  return { items, loading, error, reload };
}
