"use client";

import { useState } from "react";
import { CircleCheck, CircleX, FolderOpen } from "lucide-react";
import Badge from "@/components/admin/Badge";
import CategoryForm from "@/components/admin/CategoryForm";
import ClearableForm from "@/components/admin/ClearableForm";
import Modal from "@/components/admin/Modal";
import PageTitle from "@/components/admin/PageTitle";
import Pager from "@/components/admin/Pager";
import Table from "@/components/admin/Table";
import ListState from "@/components/ListState";
import SearchBox from "@/components/SearchBox";
import StatCards from "@/components/StatCards";
import { Button } from "@/components/ui/button";
import { deleteData } from "@/lib/api";
import { formatDate } from "@/lib/format";
import { useAction } from "@/lib/useAction";
import { useList } from "@/lib/useList";
import { matches, usePages } from "@/lib/useTable";
import { t } from "@/lib/text";

export default function AdminCategoriesPage() {
  const categories = useList("/categories");
  const action = useAction();
  const [search, setSearch] = useState("");
  // null: closed, "new": adding, otherwise the category being edited
  const [editing, setEditing] = useState(null);

  const all = categories.items;
  const found = all.filter((c) => matches(search, c.name, c.slug, c.description));
  const { visible, pager } = usePages(found);
  const count = (test) => (categories.loading ? undefined : all.filter(test).length);

  function remove(category) {
    if (!window.confirm(t("Delete \"{0}\"? This cannot be undone.", category.name))) return;
    action.run(async () => {
      await deleteData(`/categories/${category.id}`);
      await categories.reload();
    });
  }

  return (
    <>
      <PageTitle title="Manage Categories" text="The groups your food is in">
        <Button
          variant="outline"
          disabled={action.busy}
          onClick={() => action.run(categories.reload)}
        >
          {t("Refresh")}
        </Button>
        <Button onClick={() => setEditing("new")}>{t("Add new category")}</Button>
      </PageTitle>

      <StatCards
        cards={[
          { label: "Total Categories", value: count(() => true), icon: FolderOpen },
          { label: "Active Categories", value: count((c) => c.isActive), icon: CircleCheck },
          { label: "Inactive Categories", value: count((c) => !c.isActive), icon: CircleX },
        ]}
      />

      <SearchBox value={search} onChange={setSearch} label="Search categories" />
      {action.error && <p role="alert" className="text-sm font-medium text-coral">{t(action.error)}</p>}
      <ListState
        loading={categories.loading}
        error={categories.error}
        empty={found.length === 0}
        emptyText={all.length === 0 ? t("No categories yet.") : t("No category matches your search.")}
      />

      {visible.length > 0 && (
        <Table columns={["Name", "Slug", "Description", "Items", "Status", "Created", "Actions"]}>
          {visible.map((category) => (
            <tr key={category.id}>
              <td className="font-semibold text-ink">{category.name}</td>
              <td className="text-xs text-ink/60">{category.slug}</td>
              <td className="max-w-52 truncate" title={category.description}>
                {category.description || "–"}
              </td>
              <td>{category.itemCount}</td>
              <td>
                <Badge value={category.isActive ? "active" : "inactive"} />
              </td>
              <td className="whitespace-nowrap">{formatDate(category.createdAt)}</td>
              <td>
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    aria-label={t("Edit {0}", category.name)}
                    onClick={() => setEditing(category)}
                  >
                    {t("Edit")}
                  </Button>
                  <Button
                    size="sm"
                    variant="destructive"
                    disabled={action.busy}
                    aria-label={t("Delete {0}", category.name)}
                    onClick={() => remove(category)}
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
        open={editing !== null}
        onClose={() => setEditing(null)}
        title={editing === "new" ? t("Add category") : t("Edit category")}
      >
        {editing !== null && (
          <ClearableForm
            form={CategoryForm}
            category={editing === "new" ? null : editing}
            onSaved={async () => {
              setEditing(null);
              await categories.reload();
            }}
          />
        )}
      </Modal>
    </>
  );
}
