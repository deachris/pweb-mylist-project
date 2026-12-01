import { useRef, useState } from "react";
import type { FormEvent } from "react";
import CardSkeleton from "../components/LoadingCard";
import ItemCard from "../components/ItemCard";
import ItemForm from "../components/ItemForm";
import Modal from "../components/Modal";
import Summary from "../components/Summary";
import { useItems } from "../hooks/useItems";
import { deleteItem, saveItem } from "../services/itemApi";
import { buttonPrimary, card, container, errorText, formCard, inputClass, mutedText } from "../styles";
import type { Category, Item, ItemInput } from "../types";

type Props = { category?: Category };

export default function ItemsPage({ category }: Props) {
  const [searchInput, setSearchInput] = useState("");
  const [searchTitle, setSearchTitle] = useState("");
  const [editingItem, setEditingItem] = useState<Item | null>(null);
  const [deleteError, setDeleteError] = useState("");
  const { items, status, reload } = useItems(category, searchTitle);
  const addFormRef = useRef<HTMLDivElement>(null);

  function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSearchTitle(searchInput.trim());
  }

  function focusAddForm() {
    addFormRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    addFormRef.current?.querySelector("input")?.focus({ preventScroll: true });
  }

  async function addItem(input: ItemInput) {
    await saveItem(input);
    reload();
  }

  async function updateItem(input: ItemInput) {
    if (!editingItem) return;
    await saveItem(input, editingItem.id);
    setEditingItem(null);
    reload();
  }

  async function handleDelete(item: Item) {
    if (!confirm(`Hapus "${item.title}"?`)) return;

    try {
      await deleteItem(item.id);
      setDeleteError("");
      reload();
    } catch (error) {
      setDeleteError(error instanceof Error ? error.message : "Gagal menghapus data.");
    }
  }

  return (
    <div className={container}>
      <form onSubmit={handleSearch} className="flex w-full flex-col gap-2.5 min-[400px]:flex-row">
        <input
          className={inputClass}
          placeholder="Search title..."
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
        />
        <button type="submit" className={buttonPrimary}>
          Search
        </button>
      </form>

      <div ref={addFormRef}>
        <ItemForm
          className={formCard}
          defaultCategory={category ?? "Film"}
          onSave={addItem}
        />
      </div>

      {deleteError && (
        <p role="alert" className={`mt-3 text-sm ${errorText}`}>
          {deleteError}
        </p>
      )}

      <div className="mt-[30px] grid grid-cols-1 gap-4 min-[400px]:grid-cols-[repeat(auto-fill,minmax(160px,1fr))] sm:grid-cols-[repeat(auto-fill,minmax(220px,1fr))] sm:gap-6">
        {status === "loading" && (
          <>
            <p role="status" className="sr-only">
              Memuat data…
            </p>
            {Array.from({ length: 6 }, (_, i) => (
              <CardSkeleton key={i} />
            ))}
          </>
        )}

        {status === "failed" && (
          <p role="alert" className={`col-span-full text-center ${mutedText}`}>
            Data gagal dimuat. Pastikan server Express menyala di port 3000.
          </p>
        )}

        {status === "ready" && items.length === 0 && (
          <div className={`${card} col-span-full flex flex-col items-center gap-3 px-6 py-10 text-center`}>
            <span className="text-5xl" aria-hidden="true">
              {searchTitle ? "🔍" : "🎬"}
            </span>
            <p className="font-semibold">
              {searchTitle
                ? `Tidak ada hasil untuk “${searchTitle}”.`
                : `Belum ada ${category ? category.toLowerCase() : "item"} di daftarmu.`}
            </p>
            <p className={`text-sm ${mutedText}`}>
              {searchTitle ? "Coba kata kunci lain." : "Tambahkan yang pertama lewat form di atas."}
            </p>
            {!searchTitle && (
              <button type="button" className={buttonPrimary} onClick={focusAddForm}>
                Tambah sekarang
              </button>
            )}
          </div>
        )}

        {status === "ready" && items.length > 0 && <Summary items={items} />}

        {status === "ready" &&
          items.map((item, index) => (
            <ItemCard
              key={item.id}
              item={item}
              index={index}
              onEdit={setEditingItem}
              onDelete={handleDelete}
            />
          ))}
      </div>

      {editingItem && (
        <Modal title="Ubah Data" onClose={() => setEditingItem(null)}>
          <ItemForm
            key={editingItem.id}
            initial={editingItem}
            defaultCategory={editingItem.category}
            onSave={updateItem}
            onCancel={() => setEditingItem(null)}
          />
        </Modal>
      )}
    </div>
  );
}