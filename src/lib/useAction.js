"use client";

import { useState } from "react";
import { showError, showSuccess } from "@/lib/notify";

// Runs a save or delete and keeps track of "busy". An alert tells how it went:
// "done" when everything went well, otherwise the error.
export function useAction() {
  const [busy, setBusy] = useState(false);

  async function run(action, done) {
    setBusy(true);

    try {
      await action();
      if (done) showSuccess(done);
    } catch (err) {
      showError(err.message);
    }

    setBusy(false);
  }

  return { busy, run };
}
