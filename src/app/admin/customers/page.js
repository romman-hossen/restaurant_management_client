"use client";

import { useState } from "react";
import { UserCheck, UserPlus, Users, UserStar } from "lucide-react";
import Badge from "@/components/admin/Badge";
import CustomerForm from "@/components/admin/CustomerForm";
import ResetPassword from "@/components/admin/ResetPassword";
import Modal from "@/components/admin/Modal";
import PageTitle from "@/components/admin/PageTitle";
import Pager from "@/components/admin/Pager";
import Table from "@/components/admin/Table";
import ListState from "@/components/ListState";
import SearchBox from "@/components/SearchBox";
import StatCards from "@/components/StatCards";
import Switch from "@/components/Switch";
import { Button } from "@/components/ui/button";
import { deleteData, patchData } from "@/lib/api";
import { formatDate, formatPrice, fullName } from "@/lib/format";
import { askFirst } from "@/lib/notify";
import { useAction } from "@/lib/useAction";
import { useList } from "@/lib/useList";
import { matches, usePages } from "@/lib/useTable";
import { t } from "@/lib/text";

const MONTH = 30 * 24 * 60 * 60 * 1000;

export default function AdminCustomersPage() {
  const customers = useList("/customers");
  const action = useAction();
  const [search, setSearch] = useState("");
  const [adding, setAdding] = useState(false);
  const [viewing, setViewing] = useState(null);
  const [now] = useState(() => Date.now());

  const all = customers.items;
  const found = all.filter((c) => matches(search, fullName(c), c.email, c.phone_number));
  const { visible, pager } = usePages(found);
  const count = (test) => (customers.loading ? undefined : all.filter(test).length);

  const change = (request, done = "Updated successfully") =>
    action.run(async () => {
      await request();
      await customers.reload();
    }, done);

  async function remove(customer) {
    const question = t("Delete the account of {0}? Their orders stay.", fullName(customer));
    if (await askFirst(question)) change(() => deleteData(`/customers/${customer.id}`), "Deleted successfully");
  }

  const details = viewing && [
    ["Email", viewing.email],
    ["Phone", viewing.phone_number || "–"],
    ["Address", viewing.address || "–"],
    ["Joined", formatDate(viewing.createdAt)],
    ["Total orders", viewing.orders],
    ["Total spent", formatPrice(viewing.spent)],
  ];

  return (
    <>
      <PageTitle title="Manage Customers" text="Everybody with an account, except admins">
        <Button onClick={() => setAdding(true)}>{t("Add new customer")}</Button>
      </PageTitle>

      <StatCards
        cards={[
          { label: "Total Customers", value: count(() => true), icon: Users },
          { label: "Active Customers", value: count((c) => c.is_active), icon: UserCheck },
          {
            label: "Regular Customers",
            value: count((c) => c.orders >= 2),
            note: "2 orders or more",
            icon: UserStar,
          },
          {
            label: "New Customers",
            value: count((c) => now - new Date(c.createdAt) < MONTH),
            note: "last 30 days",
            icon: UserPlus,
          },
        ]}
      />

      <SearchBox value={search} onChange={setSearch} label="Search customers" />
      <ListState
        loading={customers.loading}
        error={customers.error}
        empty={found.length === 0}
        emptyText={all.length === 0 ? t("No customers yet.") : t("No customer matches your search.")}
      />

      {visible.length > 0 && (
        <Table
          columns={["ID", "Customer", "Phone", "Total orders", "Total spent", "Status", "Actions"]}
        >
          {visible.map((customer) => (
            <tr key={customer.id}>
              <td className="text-xs text-ink/60">#{customer.id.slice(-6).toUpperCase()}</td>
              <td>
                <p className="font-semibold text-ink">{fullName(customer)}</p>
                <p className="text-xs text-ink/60">{customer.email}</p>
              </td>
              <td>{customer.phone_number || "–"}</td>
              <td>{customer.orders}</td>
              <td>{formatPrice(customer.spent)}</td>
              <td>
                <div className="flex items-center gap-2">
                  <Switch
                    checked={customer.is_active}
                    disabled={action.busy}
                    label={t("{0} can log in", fullName(customer))}
                    onChange={(is_active) =>
                      change(() => patchData(`/customers/${customer.id}`, { is_active }))
                    }
                  />
                  <Badge value={customer.is_active ? "active" : "inactive"} />
                </div>
              </td>
              <td>
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    aria-label={t("View {0}", fullName(customer))}
                    onClick={() => setViewing(customer)}
                  >
                    {t("View")}
                  </Button>
                  <Button
                    size="sm"
                    variant="destructive"
                    disabled={action.busy}
                    aria-label={t("Delete {0}", fullName(customer))}
                    onClick={() => remove(customer)}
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

      <Modal open={adding} onClose={() => setAdding(false)} title="Add new customer">
        <CustomerForm
          onSaved={async () => {
            setAdding(false);
            await customers.reload();
          }}
        />
      </Modal>

      <Modal
        open={viewing !== null}
        onClose={() => setViewing(null)}
        title={viewing ? fullName(viewing) : t("Customer")}
      >
        {viewing && (
          <>
            <dl className="space-y-2.5">
              {details.map(([label, value]) => (
                <div key={label} className="flex justify-between gap-4">
                  <dt className="text-ink/60">{t(label)}</dt>
                  <dd className="min-w-0 text-right font-semibold break-words">{value}</dd>
                </div>
              ))}
            </dl>
            <ResetPassword customer={viewing} />
          </>
        )}
      </Modal>
    </>
  );
}
