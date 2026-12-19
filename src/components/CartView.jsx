"use client";

import Link from "next/link";
import { useState } from "react";
import Field from "@/components/Field";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/AuthContext";
import { postData } from "@/lib/api";
import { checkLines, clearCart, setQuantity, useCart } from "@/lib/cart";
import { formatPrice, fullName, imageSrc, paymentMethods } from "@/lib/format";
import { showError, showSuccess } from "@/lib/notify";
import { useList } from "@/lib/useList";
import { t } from "@/lib/text";

export default function CartView() {
  const { user } = useAuth();
  const saved = useCart();
  // Prices and availability may have changed since the items were added
  const menu = useList("/menu?scope=shop");
  const ready = !menu.loading && !menu.error;
  const lines = ready ? checkLines(saved, menu.items) : saved;
  const blocked = !ready || lines.some((line) => line.problem);
  // Filled in from the account until the customer types something else
  const [typedName, setTypedName] = useState(null);
  const [typedPhone, setTypedPhone] = useState(null);
  const customerName = typedName ?? (user ? fullName(user) : "");
  const phone = typedPhone ?? user?.phone_number ?? "";
  const [paymentMethod, setPaymentMethod] = useState("cash");
  const [saving, setSaving] = useState(false);
  const [placed, setPlaced] = useState(null);

  // Once new items are added, the last order's message is old news
  if (placed && saved.length > 0) setPlaced(null);

  // Only a preview. The server works out the real total.
  const usable = lines.filter((l) => !l.problem);
  const subtotal = usable.reduce((sum, l) => sum + l.price * l.quantity, 0);
  const tax = usable.reduce((sum, l) => sum + (l.price * l.quantity * l.taxRate) / 100, 0);

  async function handleSubmit(event) {
    event.preventDefault();
    setSaving(true);

    try {
      const order = await postData("/orders", {
        customerName,
        phone,
        paymentMethod,
        items: lines.map(({ itemId, variant, quantity }) => ({
          itemId,
          quantity,
          ...(variant && { variant }),
        })),
      });
      setPlaced(order);
      clearCart();
      showSuccess("Order placed");
    } catch (err) {
      showError(err.message);
      await menu.reload(); // show which line changed
    }

    setSaving(false);
  }

  if (lines.length === 0) {
    return (
      <main className="mx-auto flex w-full max-w-md flex-1 flex-col items-center justify-center gap-4 px-4 py-16 text-center">
        <h1 className="text-2xl font-extrabold text-ink">
          {placed ? t("Order placed") : t("Your cart is empty")}
        </h1>
        {placed && (
          <p className="text-sm text-ink/70">
            {t("Order #{0}, total {1}. Pay when you receive it.", placed.number, formatPrice(placed.total))}
          </p>
        )}
        <div className="flex gap-2">
          {placed && (
            <Button asChild>
              <Link href="/orders">{t("Follow my order")}</Link>
            </Button>
          )}
          <Button variant={placed ? "outline" : "default"} asChild>
            <Link href="/items">{t("Browse all items")}</Link>
          </Button>
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto grid w-full max-w-4xl grid-cols-1 items-start gap-6 px-4 py-10 md:grid-cols-[1fr_20rem]">
      <section className="min-w-0 space-y-3">
        <h1 className="text-2xl font-extrabold text-ink">{t("Your cart")}</h1>

        {lines.map((line) => (
          <div
            key={line.key}
            className="flex flex-wrap items-center gap-3 rounded-2xl border border-ink/10 bg-card p-3"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={imageSrc(line.imageUrl)}
              alt=""
              className="size-16 shrink-0 rounded-xl object-cover"
            />
            <div className="min-w-32 flex-1">
              <p className="truncate font-bold text-ink">{line.name}</p>
              <p className="text-sm text-ink/60">
                {line.variant && `${line.variant} · `}
                {formatPrice(line.price)}
              </p>
              {line.problem && (
                <p className="text-xs font-semibold text-coral">{t(line.problem)}</p>
              )}
            </div>
            <div className="ml-auto flex items-center gap-2">
              <Button
                size="icon"
                variant="outline"
                aria-label={t("One less {0}", line.name)}
                onClick={() => setQuantity(line.key, line.quantity - 1)}
              >
                −
              </Button>
              <span className="w-5 text-center text-sm font-semibold">{line.quantity}</span>
              <Button
                size="icon"
                variant="outline"
                aria-label={t("One more {0}", line.name)}
                onClick={() => setQuantity(line.key, line.quantity + 1)}
              >
                +
              </Button>
              <Button
                size="icon"
                variant="destructive"
                aria-label={t("Remove {0}", line.name)}
                onClick={() => setQuantity(line.key, 0)}
              >
                ✕
              </Button>
            </div>
          </div>
        ))}
      </section>

      <form
        onSubmit={handleSubmit}
        className="space-y-4 rounded-2xl border border-ink/10 bg-card p-4 shadow-sm"
      >
        <dl className="space-y-1 text-sm">
          <div className="flex justify-between">
            <dt>{t("Subtotal")}</dt>
            <dd>{formatPrice(subtotal)}</dd>
          </div>
          <div className="flex justify-between">
            <dt>{t("Tax")}</dt>
            <dd>{formatPrice(tax)}</dd>
          </div>
          <div className="flex justify-between text-base font-extrabold text-ink">
            <dt>{t("Total")}</dt>
            <dd>{formatPrice(subtotal + tax)}</dd>
          </div>
        </dl>

        {user ? (
          <>
            <Field
              label="Your name"
              value={customerName}
              onChange={(e) => setTypedName(e.target.value)}
              minLength={2}
              maxLength={80}
              required
            />
            <Field
              label="Phone number"
              type="tel"
              value={phone}
              onChange={(e) => setTypedPhone(e.target.value)}
              pattern="\+?[0-9]{7,15}"
              title="7 to 15 digits, optionally starting with +"
              required
            />
            <Field
              label="Payment method"
              hint="You pay when you receive your food."
              as="select"
              value={paymentMethod}
              onChange={(e) => setPaymentMethod(e.target.value)}
            >
              {Object.entries(paymentMethods).map(([value, label]) => (
                <option key={value} value={value}>
                  {t(label)}
                </option>
              ))}
            </Field>

            {menu.error && (
              <p role="alert" className="text-sm font-medium text-coral">{t(menu.error)}</p>
            )}

            <Button type="submit" className="w-full" disabled={saving || blocked}>
              {saving ? t("Placing order...") : t("Place order")}
            </Button>
          </>
        ) : (
          <Button className="w-full" asChild>
            <Link href="/login?next=/cart">{t("Login to order")}</Link>
          </Button>
        )}
      </form>
    </main>
  );
}
