import { buttonBase, card, categoryStyles, mutedText } from "../styles";
import { formatProgress, statusLabels } from "../types";
import type { Item, Status } from "../types";

type Props = {
  item: Item;
  index: number;
  onEdit: (item: Item) => void;
  onDelete: (item: Item) => void;
};

const statusColors: Record<Status, string> = {
  done: "bg-[#dcf5e7] text-[#17653a]",
  "in-progress": "bg-[#fff3d1] text-[#7a5200]",
  "not-started": "bg-[#e3e8f0] text-[#3a4a63]",
};

export default function ItemCard({ item, index, onEdit, onDelete }: Props) {
  const category = categoryStyles[item.category];
  const progressText = formatProgress(item.category, item.progress, item.total);

  return (
    <div
      style={{ animationDelay: `${Math.min(index, 8) * 40}ms` }}
      className={`${card} flex animate-appear flex-col overflow-hidden transition [animation-fill-mode:backwards] hover:-translate-y-1.5 hover:shadow-[0_10px_22px_rgba(31,58,95,0.18)] motion-reduce:animate-none`}
    >
      <div
        className={`relative flex h-[140px] items-center justify-center font-serif text-6xl font-bold sm:h-[170px] ${category.box}`}
      >
        <span>{item.title.charAt(0).toUpperCase()}</span>
        <span className="absolute top-2.5 left-2.5 rounded-full bg-navy px-3 py-1 font-[Arial,sans-serif] text-xs font-semibold text-white">
          {category.icon} {item.category}
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-2 p-3 sm:p-4">
        <h3 className="text-base font-semibold sm:text-lg">{item.title}</h3>
        <p className={`text-sm ${mutedText}`}>Genre: {item.genre || "-"}</p>
        <p className={`text-sm ${mutedText}`}>Rating: {item.rating || "-"}</p>
        {progressText && <p className={`text-sm ${mutedText}`}>{progressText}</p>}
        <span className={`self-start rounded-[10px] px-3 py-1 text-xs font-semibold ${statusColors[item.status]}`}>
          {statusLabels[item.status]}
        </span>
        <div className="mt-auto flex gap-2 pt-2">
          <button
            type="button"
            className={`${buttonBase} flex-1 rounded-lg bg-royal py-2 text-sm text-white hover:bg-royal-dark`}
            onClick={() => onEdit(item)}
          >
            Edit
          </button>
          <button
            type="button"
            className={`${buttonBase} flex-1 rounded-lg bg-pastel py-2 text-sm text-navy hover:bg-pastel-dark`}
            onClick={() => onDelete(item)}
          >
            Hapus
          </button>
        </div>
      </div>
    </div>
  );
}