"use client";

import { useId, useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { t } from "@/lib/text";

// A password input with a button that shows or hides what was typed
function PasswordInput(props) {
  const [visible, setVisible] = useState(false);
  const Icon = visible ? EyeOff : Eye;

  return (
    <div className="relative">
      <Input {...props} type={visible ? "text" : "password"} className={`${props.className ?? ""} pr-10`} />
      <button
        type="button"
        onClick={() => setVisible(!visible)}
        aria-label={visible ? t("Hide password") : t("Show password")}
        className="absolute inset-y-0 right-0 flex w-10 items-center justify-center rounded-lg text-ink/50 outline-none hover:text-ink focus-visible:ring-3 focus-visible:ring-ring/50"
      >
        <Icon className="size-4" />
      </button>
    </div>
  );
}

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
          className="h-9 w-full rounded-lg border border-input bg-card px-2 text-sm"
          {...props}
        >
          {children}
        </select>
      ) : as === "textarea" ? (
        <Textarea id={id} {...props} />
      ) : props.type === "password" ? (
        <PasswordInput id={id} {...props} />
      ) : (
        <Input id={id} {...props} />
      )}
      {hint && <p className="text-xs text-ink/60">{t(hint)}</p>}
    </div>
  );
}
