"use client";

import { useState } from "react";
import ItemForm from "@/components/ItemForm";
import ItemGrid from "@/components/ItemGrid";
import ListState from "@/components/ListState";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { deleteData } from "@/lib/api";
import { useList } from "@/lib/useList";
import { t } from "@/lib/text";

export default function AdminCartPage() {
  const menu = useList("/menu");
  const categories = useList("/categories");
  const [modalOpen, setModalOpen] = useState(false);
  const [error, setError] = useState("");

  // A new card can also create a new category, so reload both lists
  const reload = () => Promise.all([menu.reload(), categories.reload()]);

  async function handleDelete(item) {
    if (!window.confirm(t("Delete \"{0}\"?", item.name))) return;
    setError("");

    try {
      await deleteData(`/menu/${item.id}`);
    } catch (err) {
      setError(err.message);
    }
    await reload();
  }

  return (
    <>
      <div className="flex items-center justify-between gap-3">
        <h1 className="text-2xl font-extrabold text-ink">{t("Cart items ({0})", menu.items.length)}</h1>

        <Dialog open={modalOpen} onOpenChange={setModalOpen}>
          <DialogTrigger asChild>
            <Button>{t("Create card")}</Button>
          </DialogTrigger>
          <DialogContent className="max-h-[90dvh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>{t("Create card")}</DialogTitle>
              <DialogDescription>
                {t("Add a name, a category and a picture. Set the price in Menu.")}
              </DialogDescription>
            </DialogHeader>
            <ItemForm
              categories={categories.items}
              onSaved={async () => {
                setModalOpen(false);
                await reload();
              }}
            />
          </DialogContent>
        </Dialog>
      </div>

      {error && <p role="alert" className="text-sm font-medium text-coral">{t(error)}</p>}
      <ListState
        loading={menu.loading}
        error={menu.error}
        empty={menu.items.length === 0}
        emptyText="No cards yet. Press Create card to add one."
      />
      <ItemGrid items={menu.items} onDelete={handleDelete} />
    </>
  );
}
