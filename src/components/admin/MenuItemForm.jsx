"use client";

import Link from "next/link";
import { useState } from "react";
import { UtensilsCrossed } from "lucide-react";
import Badge from "@/components/admin/Badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { patchData, postData } from "@/lib/api";
import { formatPrice, imageSrc } from "@/lib/format";
import { resizeImage } from "@/lib/resizeImage";
import { t } from "@/lib/text";

// Adds a new menu item, or edits "item" when one is given.
export default function MenuItemForm({ item, categories, onSaved, onClear }) {
  const oldUrl = item?.imageUrl.startsWith("http") ? item.imageUrl : "";

  const [form, setForm] = useState({
    name: item?.name ?? "",
    category: item?.category ?? "",
    basePrice: item?.basePrice ?? "",
    taxRate: item?.taxRate ?? "",
    imageUrl: oldUrl,
    description: item?.description ?? "",
    isAvailable: item?.isAvailable ?? true,
  });
  // "key" only helps React keep each row in place
  const [variants, setVariants] = useState(() =>
    (item?.variants ?? []).map((v, index) => ({ ...v, key: index })),
  );
  const [upload, setUpload] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  // The new picture, or the one the item has now
  const link = form.imageUrl.trim();
  const preview =
    upload || (/^https?:\/\/.+/.test(link) ? link : item && !oldUrl && imageSrc(item.imageUrl));

  const set = (field) => (event) => setForm({ ...form, [field]: event.target.value });

  const setVariant = (key, field, value) =>
    setVariants(variants.map((v) => (v.key === key ? { ...v, [field]: value } : v)));

  const addVariant = () =>
    setVariants([
      ...variants,
      { key: Math.max(-1, ...variants.map((v) => v.key)) + 1, name: "", price: "" },
    ]);

  async function handleFile(event) {
    const file = event.target.files[0];
    setUpload("");
    setError("");
    if (!file) return;

    try {
      setUpload(await resizeImage(file));
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const url = form.imageUrl.trim();

    if (!item && !upload && !url) {
      setError("Add an image link or upload a picture");
      return;
    }
    setError("");
    setSaving(true);

    const body = {
      name: form.name,
      category: form.category,
      description: form.description,
      basePrice: Number(form.basePrice),
      taxRate: Number(form.taxRate),
      variants: variants.map(({ name, price }) => ({ name, price: Number(price) })),
      isAvailable: form.isAvailable,
    };
    // A picture is only sent when it was changed
    if (upload) body.image = upload;
    else if (url && url !== oldUrl) body.imageUrl = url;

    try {
      if (item) {
        await patchData(`/menu/${item.id}`, body);
      } else {
        await postData("/menu", body);
      }
      await onSaved();
    } catch (err) {
      setError(err.message);
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="itemName">{t("Item name")}</Label>
        <Input
          id="itemName"
          value={form.name}
          onChange={set("name")}
          minLength={2}
          maxLength={100}
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="itemCategory">{t("Category")}</Label>
        <select
          id="itemCategory"
          value={form.category}
          onChange={set("category")}
          required
          className="h-9 w-full rounded-lg border border-input bg-card px-2 text-sm"
        >
          <option value="">{t("Choose a category")}</option>
          {categories.map((c) => (
            <option key={c.id} value={c.name}>
              {c.name}
            </option>
          ))}
        </select>
        {categories.length === 0 && (
          <p className="text-xs text-coral">
            <Link href="/admin/categories" className="underline">{t("Add a category first")}</Link>
          </p>
        )}
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-2">
          <Label htmlFor="itemPrice">{t("Base price (BDT)")}</Label>
          <Input
            id="itemPrice"
            type="number"
            min="0"
            step="0.01"
            value={form.basePrice}
            onChange={set("basePrice")}
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="itemTax">{t("Tax rate (%)")}</Label>
          <Input
            id="itemTax"
            type="number"
            min="0"
            max="100"
            step="0.01"
            value={form.taxRate}
            onChange={set("taxRate")}
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="itemImageUrl">{t("Image URL")}</Label>
        <Input
          id="itemImageUrl"
          type="url"
          placeholder="https://..."
          value={form.imageUrl}
          onChange={set("imageUrl")}
        />
        <Label htmlFor="itemImage" className="text-xs text-ink/60">
          {t("or upload a picture")}
        </Label>
        <Input
          id="itemImage"
          type="file"
          accept="image/jpeg,image/png,image/webp"
          onChange={handleFile}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="itemDescription">{t("Description")}</Label>
        <Textarea
          id="itemDescription"
          value={form.description}
          onChange={set("description")}
          maxLength={1000}
        />
        <p className="text-xs text-ink/60">{form.description.length}/1000</p>
      </div>

      <fieldset className="space-y-2">
        <legend className="text-sm font-medium">{t("Variants (sizes or options)")}</legend>
        {variants.map((variant, index) => (
          <div key={variant.key} className="flex gap-2">
            <Input
              aria-label={t("Variant {0} name", index + 1)}
              placeholder={t("Large")}
              value={variant.name}
              onChange={(e) => setVariant(variant.key, "name", e.target.value)}
              maxLength={40}
              required
            />
            <Input
              aria-label={t("Variant {0} price", index + 1)}
              type="number"
              min="0"
              step="0.01"
              placeholder={t("Price")}
              className="w-28"
              value={variant.price}
              onChange={(e) => setVariant(variant.key, "price", e.target.value)}
              required
            />
            <Button
              type="button"
              variant="destructive"
              aria-label={t("Remove variant {0}", index + 1)}
              onClick={() => setVariants(variants.filter((v) => v.key !== variant.key))}
            >
              ✕
            </Button>
          </div>
        ))}
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={addVariant}
          disabled={variants.length >= 10}
        >
          {t("Add variant")}
        </Button>
      </fieldset>

      <label className="flex items-center gap-2 text-sm font-medium">
        <input
          type="checkbox"
          checked={form.isAvailable}
          onChange={(e) => setForm({ ...form, isAvailable: e.target.checked })}
          className="size-4 accent-coral"
        />
        {t("Available to order")}
      </label>

      <section className="space-y-2">
        <h3 className="text-sm font-medium">{t("Preview")}</h3>
        <div className="overflow-hidden rounded-2xl border border-ink/10 bg-card">
          <div className="flex h-36 items-center justify-center bg-sand/25">
            {preview ? (
              // Links can point to any site, so next/image cannot be used
              // eslint-disable-next-line @next/next/no-img-element
              <img src={preview} alt="" className="size-full object-cover" />
            ) : (
              <UtensilsCrossed className="size-8 text-coral" />
            )}
          </div>
          <div className="space-y-1 p-3">
            <div className="flex items-start justify-between gap-3">
              <p className="min-w-0 break-words font-bold text-ink">
                {form.name || t("Item name")}
              </p>
              <p className="shrink-0 font-extrabold text-ink">
                {formatPrice((variants[0] ?? { price: form.basePrice }).price)}
              </p>
            </div>
            <p className="text-xs font-medium uppercase tracking-wide text-coral">
              {form.category || t("Category")}
            </p>
            <p className="line-clamp-2 break-words text-sm text-ink/60">{form.description}</p>
            <Badge value={form.isAvailable ? "available" : "unavailable"} />
          </div>
        </div>
      </section>

      {error && <p role="alert" className="text-sm font-medium text-coral">{t(error)}</p>}

      <div className="flex gap-2">
        <Button type="submit" className="flex-1" disabled={saving}>
          {saving ? t("Saving...") : item ? t("Save changes") : t("Add item")}
        </Button>
        {!item && (
          <Button type="button" variant="outline" disabled={saving} onClick={onClear}>
            {t("Clear")}
          </Button>
        )}
      </div>
    </form>
  );
}
