import { card } from "../styles";

const block = "rounded bg-panel-head";

export default function LoadingCard() {
  return (
    <div className={`${card} flex animate-pulse flex-col overflow-hidden`} aria-hidden="true">
      <div className="h-[120px] bg-panel-head sm:h-[140px]" />
      <div className="flex flex-col gap-2 p-3 sm:p-4">
        <div className={`${block} h-5 w-3/4`} />
        <div className={`${block} h-4 w-1/2`} />
        <div className={`${block} h-4 w-2/3`} />
        <div className="mt-2 flex gap-2">
          <div className={`${block} h-9 flex-1`} />
          <div className={`${block} h-9 flex-1`} />
        </div>
      </div>
    </div>
  );
}