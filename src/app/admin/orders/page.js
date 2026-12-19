"use client";

import Link from "next/link";
import { useState } from "react";
import { CircleCheck, Clock, ShoppingBag, Wallet } from "lucide-react";
import Badge from "@/components/admin/Badge";
import Modal from "@/components/admin/Modal";
import PageTitle from "@/components/admin/PageTitle";
import Pager from "@/components/admin/Pager";
import StatusFilter from "@/components/admin/StatusFilter";
import Table from "@/components/admin/Table";
import ListState from "@/components/ListState";
import OrderDetails from "@/components/OrderDetails";
import SearchBox from "@/components/SearchBox";
import StatCards from "@/components/StatCards";
import { Button } from "@/components/ui/button";
import { deleteData, patchData } from "@/lib/api";
import { changeNote, formatDateTime, formatPrice, orderSummary } from "@/lib/format";
import { askFirst } from "@/lib/notify";
import { useAction } from "@/lib/useAction";
import { useList } from "@/lib/useList";
import { usePolling } from "@/lib/usePolling";
import { matches, usePages } from "@/lib/useTable";
import { t } from "@/lib/text";

const STATUSES = ["pending", "confirmed", "preparing", "ready", "completed", "cancelled"];

export default function AdminOrdersPage() {
  const orders = useList("/orders");
  const stats = useList("/stats");
  const action = useAction();
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [viewing, setViewing] = useState(null);
  usePolling(orders.reload, 10000); // new orders appear by themselves

  const found = orders.items.filter(
    (order) =>
      (!status || order.status === status) &&
      matches(search, `#${order.number}`, order.customerName, order.phone, order.email),
  );
  const { visible, pager } = usePages(found);
  const count = (wanted) => stats.items.orderStatus?.find((row) => row.status === wanted).count;

  const change = (request, done = "Updated successfully") =>
    action.run(async () => {
      try {
        await request();
      } finally {
        // Also after an error: somebody else may have changed the order
        await Promise.all([orders.reload(), stats.reload()]);
      }
    }, done);

  async function changeStatus(order, next) {
    if (next === "cancelled" && !(await askFirst(t("Cancel order #{0}?", order.number)))) return;
    change(() => patchData(`/orders/${order.id}/status`, { status: next }));
  }

  async function changePayment(order, next) {
    if (!(await askFirst(t("Mark order #{0} as {1}?", order.number, t(next))))) return;
    change(() => patchData(`/orders/${order.id}/payment`, { paymentStatus: next }));
  }

  async function remove(order) {
    if (!(await askFirst(t("Delete order #{0}? This cannot be undone.", order.number)))) return;
    change(() => deleteData(`/orders/${order.id}`), "Deleted successfully");
  }

  return (
    <>
      <PageTitle title="Manage Orders" text="Follow and update every order">
        <Button asChild>
          <Link href="/items">{t("Create new order")}</Link>
        </Button>
      </PageTitle>

      <StatCards
        cards={[
          {
            label: "Total Orders",
            value: stats.items.orders,
            note: changeNote(stats.items.changes?.orders),
            icon: ShoppingBag,
          },
          {
            label: "Total Revenue",
            value:
              stats.items.revenue === undefined ? undefined : formatPrice(stats.items.revenue),
            note: changeNote(stats.items.changes?.revenue) ?? "paid orders",
            icon: Wallet,
          },
          { label: "Pending Orders", value: count("pending"), icon: Clock },
          { label: "Completed Orders", value: count("completed"), icon: CircleCheck },
        ]}
      />

      <div className="flex flex-wrap gap-3">
        <SearchBox value={search} onChange={setSearch} label="Search orders" />
        <StatusFilter value={status} onChange={setStatus} options={STATUSES} />
      </div>

      <ListState
        loading={orders.loading}
        error={orders.error}
        empty={found.length === 0}
        emptyText={
          orders.items.length === 0
            ? t("No orders yet. New orders appear here by themselves.")
            : t("No order matches your search.")
        }
      />
      {orders.items.length === 200 && (
        <p className="text-sm text-ink/60">{t("Only the newest 200 orders are listed here.")}</p>
      )}

      {visible.length > 0 && (
        <Table columns={["Order", "Items", "Total", "Payment", "Status", "Actions"]}>
          {visible.map((order) => (
            <tr key={order.id}>
              <td>
                <p className="font-semibold text-ink">#{order.number}</p>
                <p className="text-xs text-ink/60">
                  {order.customerName} · {order.phone}
                </p>
                <p className="text-xs text-ink/60">{formatDateTime(order.createdAt)}</p>
              </td>
              <td className="max-w-56">{orderSummary(order.items)}</td>
              <td className="font-semibold">{formatPrice(order.total)}</td>
              <td>
                <div className="flex flex-col items-start gap-1.5">
                  <Badge value={order.paymentStatus} />
                  {order.nextPayments.map((next) => (
                    <Button
                      key={next}
                      size="xs"
                      variant="outline"
                      disabled={action.busy}
                      aria-label={t("Mark order {0} {1}", order.number, t(next))}
                      onClick={() => changePayment(order, next)}
                    >
                      {t("Mark {0}", t(next))}
                    </Button>
                  ))}
                </div>
              </td>
              <td>
                <select
                  aria-label={t("Status of order {0}", order.number)}
                  value={order.status}
                  disabled={action.busy || order.nextStatuses.length === 0}
                  onChange={(e) => changeStatus(order, e.target.value)}
                  className="h-8 rounded-lg border border-input bg-card px-2 text-sm capitalize disabled:opacity-60"
                >
                  {[order.status, ...order.nextStatuses].map((option) => (
                    <option key={option} value={option}>
                      {t(option)}
                    </option>
                  ))}
                </select>
              </td>
              <td>
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    aria-label={t("View order {0}", order.number)}
                    onClick={() => setViewing(order)}
                  >
                    {t("View")}
                  </Button>
                  <Button
                    size="sm"
                    variant="destructive"
                    disabled={action.busy}
                    aria-label={t("Delete order {0}", order.number)}
                    onClick={() => remove(order)}
                  >
                    {t("Delete")}
                  </Button>
                </div>
              </td>
            </tr>
          ))}
        </Table>
      )}
      <Pager {...pager} />

      <Modal
        open={viewing !== null}
        onClose={() => setViewing(null)}
        title={t("Order #{0}", viewing?.number)}
        text={viewing && `${viewing.customerName} · ${viewing.phone} · ${viewing.email}`}
      >
        {viewing && <OrderDetails order={viewing} />}
      </Modal>
    </>
  );
}
