"use client";

import { useState } from "react";
import Badge from "@/components/admin/Badge";
import Card from "@/components/Card";
import ListState from "@/components/ListState";
import ReservationForm from "@/components/ReservationForm";
import StatCards from "@/components/StatCards";
import { Button } from "@/components/ui/button";
import { patchData } from "@/lib/api";
import { formatDate, formatTime, today } from "@/lib/format";
import { useAction } from "@/lib/useAction";
import { useList } from "@/lib/useList";
import { useOnLeave } from "@/lib/useOnLeave";
import { t } from "@/lib/text";

export default function MyReservations() {
  const { items, loading, error, reload } = useList("/reservations/mine");
  const action = useAction();
  const [booked, setBooked] = useState(false);
  useOnLeave(() => setBooked(false));

  const count = (test) => (loading ? undefined : items.filter(test).length);

  function cancel(reservation) {
    if (!window.confirm(t("Cancel this reservation?"))) return;
    action.run(async () => {
      await patchData(`/reservations/${reservation.id}/cancel`);
      await reload();
    });
  }

  return (
    <main className="mx-auto w-full max-w-6xl space-y-6 px-4 py-10">
      <div>
        <h1 className="text-2xl font-extrabold text-ink">{t("Reservations")}</h1>
        <p className="mt-1 text-sm text-ink/60">{t("Book a table. We will confirm it soon.")}</p>
      </div>

      <StatCards
        cards={[
          { label: "All reservations", value: count(() => true) },
          { label: "Confirmed", value: count((r) => r.status === "confirmed") },
          { label: "Pending", value: count((r) => r.status === "pending") },
          { label: "Cancelled", value: count((r) => r.status === "cancelled") },
        ]}
      />

      <div className="grid items-start gap-6 lg:grid-cols-2">
        <Card title="Book a table">
          <div onChange={() => setBooked(false)}>
            <ReservationForm
              onSaved={async () => {
                setBooked(true);
                await reload();
              }}
            />
          </div>
          {booked && (
            <p role="status" className="mt-4 text-sm font-semibold text-ink">
              {t("Thank you! Your table is requested.")}
            </p>
          )}
        </Card>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-ink">{t("My reservations")}</h2>
          {action.error && <p role="alert" className="text-sm font-medium text-coral">{t(action.error)}</p>}
          <ListState
            loading={loading}
            error={error}
            empty={items.length === 0}
            emptyText="You have no reservations yet."
          />
          <ul className="space-y-3">
            {items.map((reservation) => (
              <li
                key={reservation.id}
                className="flex items-center justify-between gap-3 rounded-2xl border border-ink/10 bg-card p-4"
              >
                <div className="space-y-1 text-sm text-ink/70">
                  <p className="font-bold text-ink">
                    {formatDate(reservation.date)}, {formatTime(reservation.time)}
                  </p>
                  <p>
                    {reservation.guests} {reservation.guests === 1 ? t("guest") : t("guests")}
                  </p>
                  <Badge value={reservation.status} />
                </div>
                {reservation.status !== "cancelled" && reservation.date >= today() && (
                  <Button
                    size="sm"
                    variant="outline"
                    disabled={action.busy}
                    aria-label={t("Cancel the reservation of {0}", formatDate(reservation.date))}
                    onClick={() => cancel(reservation)}
                  >
                    {t("Cancel")}
                  </Button>
                )}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
}
