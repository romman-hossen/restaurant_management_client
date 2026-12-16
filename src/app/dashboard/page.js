"use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useAuth } from "@/context/AuthContext";
import { deleteData, patchData, postData } from "@/lib/api";
import { useCategories } from "@/lib/useCategories";

const emptyForm = { name: "", description: "" };

export default function DashboardPage() {
  const { user } = useAuth();
  const { categories, loading, error: loadError, reload } = useCategories();

  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null); // null means "adding a new one"
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  // This only hides the page. The server does not check who is calling yet.
  if (!user) {
    return (
      <main className="mx-auto flex w-full max-w-md flex-1 flex-col items-center justify-center gap-4 px-4 py-16 text-center">
        <h1 className="text-2xl font-extrabold text-ink">Please log in</h1>
        <Button asChild>
          <Link href="/login">Login</Link>
        </Button>
      </main>
    );
  }

  function resetForm() {
    setForm(emptyForm);
    setEditingId(null);
  }

  function startEditing(category) {
    setEditingId(category.id);
    setForm({ name: category.name, description: category.description });
    setError("");
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setSaving(true);

    try {
      if (editingId) {
        await patchData(`/categories/${editingId}`, form);
      } else {
        await postData("/categories", form);
      }
      resetForm();
      await reload();
    } catch (err) {
      setError(err.message);
    }

    setSaving(false);
  }

  async function handleDelete(category) {
    if (!window.confirm(`Delete "${category.name}"?`)) return;
    setError("");

    try {
      await deleteData(`/categories/${category.id}`);
      if (editingId === category.id) resetForm();
      await reload();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-10">
      <h1 className="text-2xl font-extrabold text-ink">Manage categories</h1>

      <form
        onSubmit={handleSubmit}
        className="mt-6 space-y-4 rounded-2xl border border-ink/10 bg-white p-6 shadow-sm"
      >
        <div className="space-y-2">
          <Label htmlFor="name">Name</Label>
          <Input
            id="name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            minLength={2}
            maxLength={50}
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="description">Description (optional)</Label>
          <Textarea
            id="description"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            maxLength={300}
          />
        </div>

        {error && <p className="text-sm font-medium text-coral">{error}</p>}

        <div className="flex gap-2">
          <Button type="submit" disabled={saving}>
            {saving ? "Please wait..." : editingId ? "Save changes" : "Add category"}
          </Button>
          {editingId && (
            <Button type="button" variant="outline" onClick={resetForm}>
              Cancel
            </Button>
          )}
        </div>
      </form>

      {loading && <p className="mt-6 text-sm text-ink/60">Loading...</p>}
      {loadError && <p className="mt-6 text-sm font-medium text-coral">{loadError}</p>}

      <ul className="mt-6 space-y-3">
        {categories.map((category) => (
          <li
            key={category.id}
            className="flex items-center justify-between gap-4 rounded-xl border border-ink/10 bg-white p-4"
          >
            <div className="min-w-0">
              <p className="font-semibold text-ink">{category.name}</p>
              <p className="truncate text-sm text-ink/60">{category.description}</p>
            </div>
            <div className="flex shrink-0 gap-2">
              <Button size="sm" variant="outline" onClick={() => startEditing(category)}>
                Edit
              </Button>
              <Button size="sm" variant="destructive" onClick={() => handleDelete(category)}>
                Delete
              </Button>
            </div>
          </li>
        ))}
      </ul>
    </main>
  );
}
