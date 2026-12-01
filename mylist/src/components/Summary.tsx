import { card, mutedText } from "../styles";
import type { Item } from "../types";

export default function Summary({ items }: { items: Item[] }) {
  const done = items.filter((item) => item.status === "done").length;
  const percent = Math.round((done / items.length) * 100);

  return (
    <div className={`${card} col-span-full p-4`}>
      <div className="flex items-center justify-between text-sm font-semibold">
        <span>
          {items.length} item · {done} selesai
        </span>
        <span className={mutedText}>{percent}%</span>
      </div>
      <div
        role="progressbar"
        aria-label="Item selesai"
        aria-valuenow={percent}
        aria-valuemin={0}
        aria-valuemax={100}
        className="mt-2 h-2 overflow-hidden rounded-full bg-line dark:bg-slate-700"
      >
        <div
          className="h-full rounded-full bg-royal transition-all duration-500"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}