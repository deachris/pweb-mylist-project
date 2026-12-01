export const CATEGORIES = ["Film", "Series", "Books"] as const;
export const STATUSES = ["not-started", "in-progress", "done"] as const;

export type Category = (typeof CATEGORIES)[number];
export type Status = (typeof STATUSES)[number];

export type ItemInput = {
  title: string;
  category: Category;
  genre: string;
  rating: string;
  progress: number;
  total: number | null;
  status: Status;
};

export type Item = ItemInput & { id: number };

export const statusLabels: Record<Status, string> = {
  "not-started": "Not Started",
  "in-progress": "In Progress",
  done: "Selesai",
};

type ProgressConfig = {
  unit: string;
  progressPlaceholder: string;
  totalPlaceholder: string;
  emptyText: string;
};

export const progressConfig: Record<Category, ProgressConfig | null> = {
  Film: null,
  Series: {
    unit: "episode",
    progressPlaceholder: "Episode terakhir ditonton",
    totalPlaceholder: "Total episode (opsional)",
    emptyText: "Progress: -",
  },
  Books: {
    unit: "halaman",
    progressPlaceholder: "Halaman terakhir dibaca",
    totalPlaceholder: "Total halaman (opsional)",
    emptyText: "ProgresS: -",
  },
};

export function formatProgress(category: Category, progress: number, total: number | null): string | null {
  const config = progressConfig[category];
  if (!config) return null;
  if (total !== null) return `${progress}/${total} ${config.unit}`;
  return progress > 0 ? `Sampai ${config.unit} ${progress}` : config.emptyText;
}