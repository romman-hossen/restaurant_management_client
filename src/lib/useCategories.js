"use client";

import { useCallback, useEffect, useState } from "react";
import { getData } from "@/lib/api";

// Loads the category list. Call reload() after adding, changing or deleting one.
export function useCategories() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const reload = useCallback(
    () =>
      getData("/categories")
        .then((data) => {
          setCategories(data);
          setError("");
        })
        .catch((err) => setError(err.message))
        .finally(() => setLoading(false)),
    [],
  );

  useEffect(() => {
    reload();
  }, [reload]);

  return { categories, loading, error, reload };
}
