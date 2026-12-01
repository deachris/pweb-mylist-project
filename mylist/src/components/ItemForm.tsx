import { useState } from "react";
import type { FormEvent } from "react";
import { buttonCancel, buttonPrimary, errorText, inputClass } from "../styles";
import { CATEGORIES, STATUSES, progressConfig, statusLabels } from "../types";
import type { Category, Item, ItemInput } from "../types";

type FormValues = Omit<ItemInput, "progress" | "total"> & { progress: string; total: string };

type Props = {
  initial?: Item;
  defaultCategory: Category;
  className?: string;
  onSave: (input: ItemInput) => Promise<void>;
  onCancel?: () => void;
};

function emptyForm(category: Category): FormValues {
  return { title: "", category, genre: "", rating: "", progress: "", total: "", status: "not-started" };
}

export default function ItemForm({ initial, defaultCategory, className, onSave, onCancel }: Props) {
  const [values, setValues] = useState<FormValues>(
    initial
      ? {
          title: initial.title,
          category: initial.category,
          genre: initial.genre,
          rating: initial.rating,
          progress: initial.progress ? String(initial.progress) : "",
          total: initial.total !== null ? String(initial.total) : "",
          status: initial.status,
        }
      : emptyForm(defaultCategory),
  );
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const genreEmpty = values.genre.trim() === "";
  const progressField = progressConfig[values.category];

  function updateField<K extends keyof FormValues>(key: K, value: FormValues[K]) {
    setValues((previous) => ({ ...previous, [key]: value }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (genreEmpty) {
      setError("Genre wajib diisi.");
      return;
    }

    const progress = progressField ? Math.max(0, Math.floor(Number(values.progress) || 0)) : 0;
    const total = progressField && values.total.trim() !== "" ? Math.floor(Number(values.total)) : null;

    if (total !== null && total < 1) {
      setError("Total minimal 1.");
      return;
    }
    if (total !== null && progress > total) {
      setError("Progres tidak boleh lebih besar dari total.");
      return;
    }

    setSaving(true);
    setError("");

    try {
      await onSave({
        ...values,
        title: values.title.trim(),
        genre: values.genre.trim(),
        progress,
        total,
      });
      if (!initial) setValues(emptyForm(defaultCategory));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Terjadi kesalahan.");
    } finally {
      setSaving(false);
    }
  }

  function handleCancel() {
    setValues(emptyForm(defaultCategory));
    setError("");
    onCancel?.();
  }

  return (
    <form onSubmit={handleSubmit} className={className}>
      <div>
        <h2 className="text-xl font-semibold">{initial ? "Ubah Data" : "Tambah Data"}</h2>
      </div>
      <div className="mt-3 grid grid-cols-[repeat(auto-fit,minmax(160px,1fr))] gap-2.5">
        <input
          className={inputClass}
          placeholder="Title"
          required
          value={values.title}
          onChange={(e) => updateField("title", e.target.value)}
        />
        <select
          className={inputClass}
          value={values.category}
          onChange={(e) => updateField("category", e.target.value as Category)}
        >
          {CATEGORIES.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
        <input
          className={inputClass}
          placeholder="Genre (wajib)"
          required
          value={values.genre}
          onChange={(e) => updateField("genre", e.target.value)}
        />
        <input
          className={inputClass}
          type="number"
          min="0"
          max="10"
          step="0.1"
          placeholder="Rating"
          value={values.rating}
          onChange={(e) => updateField("rating", e.target.value)}
        />
        <select
          className={inputClass}
          value={values.status}
          onChange={(e) => updateField("status", e.target.value as ItemInput["status"])}
        >
          {STATUSES.map((status) => (
            <option key={status} value={status}>
              {statusLabels[status]}
            </option>
          ))}
        </select>
        {progressField && (
          <>
            <input
              className={inputClass}
              type="number"
              min="0"
              step="1"
              placeholder={progressField.progressPlaceholder}
              value={values.progress}
              onChange={(e) => updateField("progress", e.target.value)}
            />
            <input
              className={inputClass}
              type="number"
              min="1"
              step="1"
              placeholder={progressField.totalPlaceholder}
              value={values.total}
              onChange={(e) => updateField("total", e.target.value)}
            />
          </>
        )}
      </div>
      {error && (
        <p role="alert" className={`mt-3 text-sm ${errorText}`}>
          {error}
        </p>
      )}
      <div className="mt-3.5 flex justify-end gap-2.5">
        <button type="submit" disabled={saving || genreEmpty} className={buttonPrimary}>
          {initial ? "Simpan" : "Tambah"}
        </button>
        <button type="button" onClick={handleCancel} className={buttonCancel}>
          Batal
        </button>
      </div>
    </form>
  );
}