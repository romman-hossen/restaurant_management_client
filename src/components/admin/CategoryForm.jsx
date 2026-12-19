"use client";

import { useState } from "react";
import { UtensilsCrossed } from "lucide-react";
import Badge from "@/components/admin/Badge";
import Field from "@/components/Field";
import Switch from "@/components/Switch";
import { Button } from "@/components/ui/button";
import { patchData, postData } from "@/lib/api";
import { useAction } from "@/lib/useAction";
import { t } from "@/lib/text";

const tips = [
  "Choose a short, clear name.",
  "A short description helps customers choose.",
  "Make a category inactive to hide it without deleting it.",
];

// Adds a new category, or edits "category" when one is given.
export default function CategoryForm({ category, onSaved, onClear }) {
  const { busy, error, run } = useAction();
  const [form, setForm] = useState({
    name: category?.name ?? "",
    slug: category?.slug ?? "",
    description: category?.description ?? "",
    imageUrl: category?.imageUrl ?? "",
    isActive: category?.isActive ?? true,
  });

  const bind = (field) => ({
    value: form[field],
    onChange: (event) => setForm({ ...form, [field]: event.target.value }),
  });

  function handleSubmit(event) {
    event.preventDefault();
    run(async () => {
      if (category) await patchData(`/categories/${category.id}`, form);
      else await postData("/categories", form);
      await onSaved();
    });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Field label="Category name" placeholder="Burgers" maxLength={60} required {...bind("name")} />
      <Field
        label="Slug"
        hint="Leave it empty to make it from the name."
        placeholder="burgers"
        maxLength={80}
        {...bind("slug")}
      />
      <Field
        label="Description"
        hint={`${form.description.length}/300`}
        as="textarea"
        maxLength={300}
        {...bind("description")}
      />
      <Field
        label="Image link"
        type="url"
        pattern="https?://.+"
        placeholder="https://example.com/burger.jpg"
        maxLength={1000}
        {...bind("imageUrl")}
      />
      <div className="flex items-center gap-3 text-sm text-ink">
        <Switch
          checked={form.isActive}
          label="Show this category to customers"
          onChange={(isActive) => setForm({ ...form, isActive })}
        />
        {form.isActive ? t("Active: customers can see it") : t("Inactive: hidden with its food")}
      </div>

      <div className="flex items-center gap-3 rounded-xl bg-sand/25 p-3">
        <span className="flex size-14 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-card">
          {form.imageUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={form.imageUrl} alt="" className="size-full object-cover" />
          ) : (
            <UtensilsCrossed className="size-6 text-coral" />
          )}
        </span>
        <div className="min-w-0 space-y-1">
          <p className="truncate font-bold text-ink">{form.name || t("Category name")}</p>
          <Badge value={form.isActive ? "active" : "inactive"} />
        </div>
      </div>

      {!category && (
        <section className="text-sm text-ink/70">
          <h3 className="font-bold text-ink">{t("Tips")}</h3>
          <ul className="mt-1 list-disc space-y-1 pl-4">
            {tips.map((tip) => (
              <li key={tip}>{t(tip)}</li>
            ))}
          </ul>
        </section>
      )}

      {error && <p role="alert" className="text-sm font-medium text-coral">{t(error)}</p>}
      <div className="flex gap-2">
        <Button type="submit" className="flex-1" disabled={busy}>
          {busy ? t("Saving...") : category ? t("Save changes") : t("Create category")}
        </Button>
        {!category && (
          <Button type="button" variant="outline" disabled={busy} onClick={onClear}>
            {t("Clear")}
          </Button>
        )}
      </div>
    </form>
  );
}
