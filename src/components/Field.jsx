"use client";

import { useId } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { t } from "@/lib/text";

// A label with its input. Use as="textarea" for long text, or as="select" with
// <option> children. Everything else goes to the input itself.
export default function Field({ label, hint, as, className, children, ...rest }) {
  const id = useId();
  const props = { ...rest, title: t(rest.title) };
  const required = props.required && (
    <span aria-hidden="true" className="text-coral">
      *
    </span>
  );

  return (
    <div className={`space-y-2 ${className ?? ""}`}>
      <Label htmlFor={id}>
        {t(label)} {required}
      </Label>
      {as === "select" ? (
        <select
          id={id}
          className="h-9 w-full rounded-lg border border-input bg-white px-2 text-sm"
          {...props}
        >
          {children}
        </select>
      ) : as === "textarea" ? (
        <Textarea id={id} {...props} />
      ) : (
        <Input id={id} {...props} />
      )}
      {hint && <p className="text-xs text-ink/60">{t(hint)}</p>}
    </div>
  );
}
