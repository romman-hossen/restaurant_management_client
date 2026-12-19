import { toast } from "sonner";
import { t } from "@/lib/text";

// The small alerts in the corner. <Alerts /> in the layout draws them.
// The text is also the id, so the same alert is never shown twice at once.
export const showSuccess = (text) => toast.success(t(text), { id: text });
export const showInfo = (text) => toast.info(t(text), { id: text });
export const showError = (text) => toast.error(t(text), { id: text, duration: 7000 });

// For an alert that must be seen after the page loads again
const LATER = "alert-later";
export const showAfterReload = (text) => sessionStorage.setItem(LATER, text);

export function showSavedAlert() {
  const text = sessionStorage.getItem(LATER);
  sessionStorage.removeItem(LATER);
  if (text) showSuccess(text);
}

// Asks a yes or no question in a nice box:  if (!(await askFirst("Sure?"))) return;
let openBox = () => {};
export const onQuestion = (open) => {
  openBox = open;
};
export const askFirst = (text) => new Promise((answer) => openBox({ text, answer }));
