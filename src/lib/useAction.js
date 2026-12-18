"use client";

import { useState } from "react";

// Runs a save or delete and keeps track of "busy" and the error message.
// run() answers true when everything went well.
export function useAction() {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function run(action) {
    let ok = true;
    setError("");
    setBusy(true);

    try {
      await action();
    } catch (err) {
      setError(err.message);
      ok = false;
    }

    setBusy(false);
    return ok;
  }

  return { busy, error, run };
}
