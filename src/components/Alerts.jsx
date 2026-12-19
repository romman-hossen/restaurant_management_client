"use client";

import { useEffect, useRef, useState } from "react";
import { AlertDialog } from "radix-ui";
import { CircleCheck, CircleX, Info, TriangleAlert } from "lucide-react";
import { Toaster } from "sonner";
import { Button } from "@/components/ui/button";
import { onQuestion, showSavedAlert } from "@/lib/notify";
import { t } from "@/lib/text";

// The colours of the theme, so the alerts fit the dark and the light look
const colors = {
  "--normal-bg": "var(--popover)",
  "--normal-text": "var(--popover-foreground)",
  "--normal-border": "var(--border)",
  "--border-radius": "0.875rem",
};

// Below the top bar
const offset = { top: 80, right: 16 };
const mobileOffset = { top: 76, left: 16, right: 16 };

// The box that askFirst() opens
function Question() {
  const [question, setQuestion] = useState(null);
  const [open, setOpen] = useState(false);
  const askedFrom = useRef(null);

  useEffect(() => {
    onQuestion((next) => {
      askedFrom.current = document.activeElement;
      setQuestion(next);
      setOpen(true);
    });
  }, []);

  function reply(yes) {
    question.answer(yes);
    setOpen(false);
  }

  return (
    <AlertDialog.Root open={open} onOpenChange={(isOpen) => !isOpen && reply(false)}>
      <AlertDialog.Portal>
        <AlertDialog.Overlay className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs duration-150 data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0" />
        <AlertDialog.Content
          aria-describedby={undefined}
          // Back to the button that asked, for people who use the keyboard
          onCloseAutoFocus={(event) => {
            event.preventDefault();
            askedFrom.current?.focus();
          }}
          className="fixed top-1/2 left-1/2 z-50 w-[calc(100%-2rem)] max-w-sm -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-ink/10 bg-popover p-6 text-center shadow-2xl duration-150 outline-none data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95 motion-reduce:animate-none"
        >
          <span className="mx-auto flex size-14 items-center justify-center rounded-full bg-coral/15 text-coral">
            <TriangleAlert className="size-7" />
          </span>
          <AlertDialog.Title className="mt-4 text-lg font-bold break-words text-ink">
            {question?.text}
          </AlertDialog.Title>
          <div className="mt-6 grid grid-cols-2 gap-3">
            <AlertDialog.Cancel asChild>
              <Button variant="outline" size="lg">
                {t("No")}
              </Button>
            </AlertDialog.Cancel>
            <Button size="lg" onClick={() => reply(true)}>
              {t("Yes")}
            </Button>
          </div>
        </AlertDialog.Content>
      </AlertDialog.Portal>
    </AlertDialog.Root>
  );
}

export default function Alerts() {
  useEffect(showSavedAlert, []);

  return (
    <>
      <Toaster
        position="top-right"
        offset={offset}
        mobileOffset={mobileOffset}
        closeButton
        style={colors}
        containerAriaLabel="Alerts"
        icons={{
          success: <CircleCheck className="size-5 text-sage" />,
          error: <CircleX className="size-5 text-destructive" />,
          info: <Info className="size-5 text-coral" />,
        }}
        toastOptions={{
          classNames: {
            // Can also be closed while a popup is open
            toast: "pointer-events-auto gap-3! font-sans! shadow-xl!",
            title: "text-sm font-semibold!",
            success: "border-l-4! border-l-sage!",
            error: "border-l-4! border-l-destructive!",
            info: "border-l-4! border-l-coral!",
          },
        }}
      />
      <Question />
    </>
  );
}
