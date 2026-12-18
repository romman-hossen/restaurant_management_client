"use client";

import Link from "next/link";
import { useState } from "react";
import Badge from "@/components/admin/Badge";
import ListState from "@/components/ListState";
import OrderDetails from "@/components/OrderDetails";
import { RateOrder } from "@/components/Rating";
import SearchBox from "@/components/SearchBox";
import StatCards from "@/components/StatCards";
import { Button } from "@/components/ui/button";
import { formatDateTime, isThisMonth } from "@/lib/format";
import { useList } from "@/lib/useList";
import { usePolling } from "@/lib/usePolling";
import { matches } from "@/lib/useTable";
import { t } from "@/lib/text";

export default function MyOrders() {
  const { items, loading, error, reload } = useList("/orders/mine");
  usePolling(reload, 15000); // the kitchen may change the status

  const [search, setSearch] = useState("");
  const found = items.filter((order) =>
    matches(search, `#${order.number}`, order.status, ...order.items.map((item) => item.name)),
  );

  const count = (status) => items.filter((order) => order.status === status).length;
  const completed = count("completed");
  const cancelled = count("cancelled");
  const thisMonth = items.filter((order) => isThisMonth(order.createdAt)).length;
  const show = (value) => (loading ? undefined : value);

  return (
    <main className="mx-auto w-full max-w-6xl space-y-6 px-4 py-10">
      <div className="flex items-center justify-between gap-3">
        <h1 className="text-2xl font-extrabold text-ink">{t("My orders")}</h1>
        <Button asChild>
          <Link href="/items">{t("Order food")}</Link>
        </Button>
      </div>

      <StatCards
        cards={[
          {
            label: "All orders",
            value: show(items.length),
            note: thisMonth > 0 ? t("{0} this month", thisMonth) : undefined,
          },
          { label: "In progress", value: show(items.length - completed - cancelled) },
          { label: "Completed", value: show(completed) },
          { label: "Cancelled", value: show(cancelled) },
        ]}
      />
      {items.length > 0 && (
        <SearchBox value={search} onChange={setSearch} label="Search orders" />
      )}
      <ListState
        loading={loading}
        error={error}
        empty={found.length === 0}
        emptyText={
          items.length === 0 ? t("You have not ordered anything yet.") : t("No order matches your search.")
        }
      />

      <ul className="grid items-start gap-4 md:grid-cols-2">
        {found.map((order) => (
          <li key={order.id} className="rounded-2xl border border-ink/10 bg-white p-5 shadow-sm">
            <div className="mb-3 flex items-start justify-between gap-3">
              <div>
                <h2 className="font-bold text-ink">{t("Order #{0}", order.number)}</h2>
                <p className="text-xs text-ink/60">{formatDateTime(order.createdAt)}</p>
              </div>
              <div className="flex gap-1.5">
                <Badge value={order.status} />
                <Badge value={order.paymentStatus} />
              </div>
            </div>
            <OrderDetails order={order} />
            {order.status === "completed" && <RateOrder order={order} onSaved={reload} />}
          </li>
        ))}
      </ul>
    </main>
  );
}
