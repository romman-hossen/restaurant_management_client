"use client";

import { useState } from "react";
import Badge from "@/components/admin/Badge";
import PageTitle from "@/components/admin/PageTitle";
import Pager from "@/components/admin/Pager";
import StatusFilter from "@/components/admin/StatusFilter";
import Table from "@/components/admin/Table";
import ListState from "@/components/ListState";
import SearchBox from "@/components/SearchBox";
import { Button } from "@/components/ui/button";
import { patchData } from "@/lib/api";
import { formatDate, formatPrice, paymentMethods } from "@/lib/format";
import { useAction } from "@/lib/useAction";
import { useList } from "@/lib/useList";
import { matches, usePages } from "@/lib/useTable";
import { t } from "@/lib/text";

// Every order has exactly one payment, so this list is made from the orders.
export default function AdminPaymentsPage() {
  const orders = useList("/orders");
  const action = useAction();
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");

  const found = orders.items.filter(
    (order) =>
      (!status || order.paymentStatus === status) &&
      matches(
        search,
        `PAY-${order.number}`,
        `#${order.number}`,
        order.customerName,
        order.email,
        paymentMethods[order.paymentMethod],
      ),
  );
  const { visible, pager } = usePages(found);

  function change(order, next) {
    if (!window.confirm(t("Mark order #{0} as {1}?", order.number, t(next)))) return;
    action.run(async () => {
      await patchData(`/orders/${order.id}/payment`, { paymentStatus: next });
      await orders.reload();
    });
  }

  return (
    <>
      <PageTitle title="Manage Payments" text="Who paid, how much and how" />

      <div className="flex flex-wrap gap-3">
        <SearchBox value={search} onChange={setSearch} label="Search payments" />
        <StatusFilter
          value={status}
          onChange={setStatus}
          options={["unpaid", "paid", "failed", "refunded"]}
        />
      </div>

      {action.error && <p role="alert" className="text-sm font-medium text-coral">{t(action.error)}</p>}
      <ListState
        loading={orders.loading}
        error={orders.error}
        empty={found.length === 0}
        emptyText={orders.items.length === 0 ? t("No payments yet.") : t("No payment matches.")}
      />
      {orders.items.length === 200 && (
        <p className="text-sm text-ink/60">{t("Only the newest 200 orders are listed here.")}</p>
      )}

      {visible.length > 0 && (
        <Table
          columns={["Payment ID", "Customer", "Order", "Method", "Amount", "Paid on", "Status", "Action"]}
        >
          {visible.map((order) => (
            <tr key={order.id}>
              <td className="font-semibold whitespace-nowrap">PAY-{order.number}</td>
              <td>
                <p className="font-semibold text-ink">{order.customerName}</p>
                <p className="text-xs text-ink/60">{order.email}</p>
              </td>
              <td>#{order.number}</td>
              <td>{t(paymentMethods[order.paymentMethod])}</td>
              <td className="font-semibold">{formatPrice(order.total)}</td>
              <td className="whitespace-nowrap">
                {order.paidAt ? formatDate(order.paidAt) : "–"}
              </td>
              <td>
                <Badge value={order.paymentStatus} />
              </td>
              <td>
                {order.nextPayments.map((next) => (
                  <Button
                    key={next}
                    size="sm"
                    variant="outline"
                    disabled={action.busy}
                    aria-label={t("Mark order {0} {1}", order.number, t(next))}
                    onClick={() => change(order, next)}
                  >
                    {t("Mark {0}", t(next))}
                  </Button>
                ))}
              </td>
            </tr>
          ))}
        </Table>
      )}
      <Pager {...pager} />
    </>
  );
}
