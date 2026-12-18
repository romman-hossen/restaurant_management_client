"use client";

import { useState } from "react";

// Draws "form" and gives it onClear, which starts it again with empty fields
export default function ClearableForm({ form: Form, ...props }) {
  const [round, setRound] = useState(0);

  return <Form key={round} onClear={() => setRound(round + 1)} {...props} />;
}
