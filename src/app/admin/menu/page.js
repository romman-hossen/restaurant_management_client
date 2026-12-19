"use client";

import { useState } from "react";
import { CircleCheck, CircleX, UtensilsCrossed } from "lucide-react";
import ClearableForm from "@/components/admin/ClearableForm";
import MenuItemForm from "@/components/admin/MenuItemForm";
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
import { formatPrice, imageSrc } from "@/lib/format";
import { askFirst } from "@/lib/notify";
import { useAction } from "@/lib/useAction";
import { useList } from "@/lib/useList";
import { matches, usePages } from "@/lib/useTable";
import { t } from "@/lib/text";

export default function AdminMenuPage() {
  const menu = useList("/menu");
  const categories = useList("/categories");
  const action = useAction();
  const [search, setSearch] = useState("");
  // null: closed, "new": adding, otherwise the item being edited
  const [editing, setEditing] = useState(null);

  const found = menu.items.filter((item) =>
    matches(search, item.name, item.category, item.description),
  );
  const { visible, pager } = usePages(found);
  const count = (test) => (menu.loading ? undefined : menu.items.filter(test).length);

  const reload = () => Promise.all([menu.reload(), categories.reload()]);

  const change = (request, done = "Updated successfully") =>
    action.run(async () => {
      await request();
      await menu.reload();
    }, done);

  async function remove(item) {
    if (!(await askFirst(t("Delete \"{0}\"?", item.name)))) return;
    change(() => deleteData(`/menu/${item.id}`), "Deleted successfully");
  }

  return (
    <>
      <PageTitle title="Manage Food Items" text="Prices, options and availability">
        <Button variant="outline" disabled={action.busy} onClick={() => action.run(reload)}>
          {t("Refresh")}
        </Button>
        <Button onClick={() => setEditing("new")}>{t("Add New Menu Item")}</Button>
      </PageTitle>

      <StatCards
        cards={[
          { label: "Total Food Items", value: count(() => true), icon: UtensilsCrossed },
          { label: "Available", value: count((item) => item.isAvailable), icon: CircleCheck },
          { label: "Unavailable", value: count((item) => !item.isAvailable), icon: CircleX },
        ]}
      />

      <SearchBox value={search} onChange={setSearch} label="Search food items" />

      <Modal
        open={editing !== null}
        onClose={() => setEditing(null)}
        title={editing === "new" ? t("Add menu item") : t("Edit menu item")}
        text="Prices are in Bangladeshi taka."
      >
        {editing !== null && (
          <ClearableForm
            form={MenuItemForm}
            item={editing === "new" ? null : editing}
            categories={categories.items}
            onSaved={async () => {
              setEditing(null);
              await reload();
            }}
          />
        )}
      </Modal>

      <ListState
        loading={menu.loading}
        error={menu.error}
        empty={found.length === 0}
        emptyText={menu.items.length === 0 ? t("No menu items yet.") : t("No food matches your search.")}
      />

      {visible.length > 0 && (
        <Table columns={["Item", "Category", "Price", "Tax", "Available", "Actions"]}>
          {visible.map((item) => (
            <tr key={item.id}>
              <td>
                <div className="flex items-center gap-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={imageSrc(item.imageUrl)}
                    alt=""
                    className="size-10 shrink-0 rounded-lg object-cover"
                  />
                  <div>
                    <p className="font-semibold text-ink">{item.name}</p>
                    {item.variants.length > 0 && (
                      <p className="text-xs text-ink/60">
                        {item.variants.map((v) => `${v.name} ${formatPrice(v.price)}`).join(", ")}
                      </p>
                    )}
                  </div>
                </div>
              </td>
              <td>{item.category}</td>
              <td>{formatPrice(item.basePrice)}</td>
              <td>{item.taxRate}%</td>
              <td>
                <Switch
                  checked={item.isAvailable}
                  disabled={action.busy}
                  label={t("{0} available", item.name)}
                  onChange={(isAvailable) =>
                    change(() => patchData(`/menu/${item.id}`, { isAvailable }))
                  }
                />
              </td>
              <td>
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    aria-label={t("Edit {0}", item.name)}
                    onClick={() => setEditing(item)}
                  >
                    {t("Edit")}
                  </Button>
                  <Button
                    size="sm"
                    variant="destructive"
                    aria-label={t("Delete {0}", item.name)}
                    onClick={() => remove(item)}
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
    </>
  );
}
