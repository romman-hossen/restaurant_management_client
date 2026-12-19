"use client";

import { useId, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { postData } from "@/lib/api";
import { resizeImage } from "@/lib/resizeImage";
import { t } from "@/lib/text";

// The three inputs of a food card. Used in the popup and on the Menu tab.
export default function ItemForm({ categories, onSaved }) {
  const id = useId();
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [image, setImage] = useState("");
  const [fileKey, setFileKey] = useState(0); // changing it empties the file input
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  async function handleFile(event) {
    const file = event.target.files[0];
    setImage("");
    setError("");
    if (!file) return;

    try {
      setImage(await resizeImage(file));
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (!image) {
      setError("Please choose an image");
      return;
    }
    setError("");
    setSaving(true);

    try {
      await postData("/menu", { name, category, image });
      setName("");
      setCategory("");
      setImage("");
      setFileKey((key) => key + 1);
      await onSaved();
    } catch (err) {
      setError(err.message);
    }

    setSaving(false);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor={`${id}-name`}>{t("Item name")}</Label>
        <Input
          id={`${id}-name`}
          value={name}
          onChange={(e) => setName(e.target.value)}
          minLength={2}
          maxLength={100}
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor={`${id}-category`}>{t("Category")}</Label>
        <Input
          id={`${id}-category`}
          list={`${id}-categories`}
          placeholder={t("Pick one or type a new one")}
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          minLength={2}
          maxLength={60}
          required
        />
        <datalist id={`${id}-categories`}>
          {categories.map((c) => (
            <option key={c.id} value={c.name} />
          ))}
        </datalist>
      </div>

      <div className="space-y-2">
        <Label htmlFor={`${id}-image`}>{t("Image")}</Label>
        <Input
          key={fileKey}
          id={`${id}-image`}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          onChange={handleFile}
          required
        />
        {image && (
          // A preview of a local file, so next/image is not needed
          // eslint-disable-next-line @next/next/no-img-element
          <img src={image} alt={t("Preview")} className="h-28 rounded-lg object-cover" />
        )}
      </div>

      {error && <p role="alert" className="text-sm font-medium text-coral">{t(error)}</p>}

      <Button type="submit" className="w-full" disabled={saving}>
        {saving ? t("Saving...") : t("Save to cart")}
      </Button>
    </form>
  );
}
