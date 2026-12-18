import { API_URL } from "@/lib/api";
import { dateLocale, t } from "@/lib/text";

export const formatPrice = (amount) =>
  `৳${Number(amount).toLocaleString("en-US", { maximumFractionDigits: 2 })}`;

export const formatDateTime = (value) =>
  new Date(value).toLocaleString(dateLocale(), {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Dhaka",
  });

export const formatDate = (value) =>
  new Date(value).toLocaleDateString(dateLocale(), { dateStyle: "medium", timeZone: "Asia/Dhaka" });

// "19:30" -> "7:30 PM"
export function formatTime(time) {
  const [hours, minutes] = time.split(":");
  return `${hours % 12 || 12}:${minutes} ${hours < 12 ? "AM" : "PM"}`;
}

// 12 -> "+12% from last month". Nothing when there is no last month to compare.
export const changeNote = (percent) =>
  typeof percent === "number"
    ? t("{0}% from last month", percent > 0 ? `+${percent}` : percent)
    : undefined;

export const orderSummary = (items) =>
  items
    .map((i) => `${i.quantity}× ${i.name}${i.variant ? ` (${i.variant})` : ""}`)
    .join(", ");

export const fullName = (user) => `${user.first_name} ${user.last_name}`;

// A picture is either a full link or a path on our own API
export const imageSrc = (url) => (url.startsWith("http") ? url : API_URL + url);

export const paymentMethods = { cash: "Cash", bkash: "bKash", nagad: "Nagad", card: "Card" };

// The date in Bangladesh, like "2026-12-31"
const localDate = (value) =>
  new Date(value).toLocaleDateString("en-CA", { timeZone: "Asia/Dhaka" });
export const today = () => localDate(Date.now());
export const isThisMonth = (value) => localDate(value).slice(0, 7) === today().slice(0, 7);
