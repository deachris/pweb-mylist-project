import type { Category, Item, ItemInput } from "../types";

const API = "/api/items";

type Filter = { title?: string; category?: Category };

async function checkResponse(response: Response) {
  if (response.ok) return;
  const body = await response.json().catch(() => null);
  throw new Error(body?.message ?? "API mengirim status HTTP " + response.status);
}

export async function fetchItems(filter: Filter, signal: AbortSignal): Promise<Item[]> {
  const params = new URLSearchParams();
  if (filter.title) params.set("title", filter.title);
  if (filter.category) params.set("category", filter.category);
  const query = params.toString();

  const response = await fetch(query ? `${API}?${query}` : API, { signal });
  await checkResponse(response);
  return response.json();
}

export async function saveItem(input: ItemInput, id?: number): Promise<Item> {
  const response = await fetch(id ? `${API}/${id}` : API, {
    method: id ? "PUT" : "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });
  await checkResponse(response);
  return response.json();
}

export async function deleteItem(id: number): Promise<void> {
  const response = await fetch(`${API}/${id}`, { method: "DELETE" });
  await checkResponse(response);
}