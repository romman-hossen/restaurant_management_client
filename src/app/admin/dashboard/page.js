"use client";

import Link from "next/link";
import {
  CalendarDays,
  ClipboardList,
  Clock,
  History,
  ShoppingBag,
  Users,
  UtensilsCrossed,
  Wallet,
} from "lucide-react";
import Badge from "@/components/admin/Badge";
import BarList from "@/components/admin/BarList";
import PageTitle from "@/components/admin/PageTitle";
import RevenueChart from "@/components/admin/RevenueChart";
import Table from "@/components/admin/Table";
import Card from "@/components/Card";
import ListState from "@/components/ListState";
import StatCards from "@/components/StatCards";
import { changeNote, formatDateTime, formatPrice, orderSummary, today } from "@/lib/format";
import { useList } from "@/lib/useList";
import { t } from "@/lib/text";

export default function DashboardPage() {
  const { items: stats, loading, error } = useList("/stats");
  const orders = useList("/orders");
  const ready = !loading && !error;
  const pending = stats.orderStatus?.find((row) => row.status === "pending").count;

  return (
    <>
      <PageTitle title="Dashboard" text="How your restaurant is doing" />
      <ListState error={error} />

      <StatCards
        cards={[
          {
            label: "Total Orders",
            value: stats.orders,
            note: changeNote(stats.changes?.orders),
            icon: ShoppingBag,
          },
          { label: "Total Orders Today", value: stats.ordersToday, icon: ClipboardList },
          { label: "Pending Orders", value: pending, note: "waiting for you", icon: Clock },
          {
            label: "Total Revenue (BDT)",
            value: ready ? formatPrice(stats.revenue) : undefined,
            note: changeNote(stats.changes?.revenue) ?? "paid orders",
            icon: Wallet,
          },
          {
            label: "Total Customers",
            value: stats.customers,
            note: changeNote(stats.changes?.customers),
            icon: Users,
          },
          {
            label: "Reservations",
            value: stats.reservations,
            note: changeNote(stats.changes?.reservations),
            icon: CalendarDays,
          },
          { label: "Total Menu Items", value: stats.menuItems, icon: UtensilsCrossed },
          {
            label: "Recent System Changes",
            value: stats.recentChanges,
            note: "last 24 hours",
            icon: History,
          },
        ]}
      />

      {ready && (
        <>
          <Card
            title={t("Revenue in {0}", stats.year)}
            text={t("Paid orders, {0} in total", formatPrice(stats.monthlyRevenue.reduce((a, b) => a + b, 0)))}
          >
            <RevenueChart
              values={stats.monthlyRevenue}
              monthsSoFar={Number(today().slice(5, 7))}
            />
          </Card>

          <div className="grid gap-5 lg:grid-cols-2">
            <Card title="Order Status" text="Number of orders in each step">
              <BarList
                rows={stats.orderStatus.map(({ status, count }) => ({ name: status, count }))}
              />
            </Card>
            <Card title="Orders by Category" text="Number of orders per food category">
              <ListState empty={stats.categoryOrders.length === 0} emptyText="No orders yet." />
              <BarList
                rows={stats.categoryOrders.map(({ name, orders: count }) => ({ name, count }))}
              />
            </Card>
          </div>
        </>
      )}

      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold text-ink">{t("Recent orders")}</h2>
        <Link href="/admin/orders" className="text-sm font-semibold text-coral">
          {t("See all")}
        </Link>
      </div>
      <ListState
        loading={orders.loading}
        error={orders.error}
        empty={orders.items.length === 0}
        emptyText="No orders yet."
      />
      {orders.items.length > 0 && (
        <Table columns={["Order", "Customer", "Items", "Amount", "Payment", "Status", "Time"]}>
          {orders.items.slice(0, 6).map((order) => (
            <tr key={order.id}>
              <td className="font-semibold">#{order.number}</td>
              <td>{order.customerName}</td>
              <td className="max-w-48 truncate">{orderSummary(order.items)}</td>
              <td>{formatPrice(order.total)}</td>
              <td>
                <Badge value={order.paymentStatus} />
              </td>
              <td>
                <Badge value={order.status} />
              </td>
              <td className="whitespace-nowrap">{formatDateTime(order.createdAt)}</td>
            </tr>
          ))}
        </Table>
      )}
    </>
  );
}
