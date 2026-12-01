import { useEffect, useState } from "react";
import { fetchItems } from "../services/itemApi";
import type { Category, Item } from "../types";

export type LoadStatus = "loading" | "ready" | "failed";

export function useItems(category: Category | undefined, title: string) {
  const [items, setItems] = useState<Item[]>([]);
  const [status, setStatus] = useState<LoadStatus>("loading");
  const [version, setVersion] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      try {
        const data = await fetchItems({ category, title }, controller.signal);
        setItems(data);
        setStatus("ready");
      } catch {
        if (!controller.signal.aborted) setStatus("failed");
      }
    }

    void load();
    return () => controller.abort();
  }, [category, title, version]);

  return { items, status, reload: () => setVersion((value) => value + 1) };
}