import type { Category } from "./types";

export const inputClass =
  "w-full min-w-0 flex-1 rounded-full border border-line bg-white px-[18px] py-3 text-[15px] outline-none focus:border-navy focus:ring-3 focus:ring-navy/15 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100 dark:placeholder:text-slate-400 dark:focus:border-pastel dark:focus:ring-pastel/20";

export const buttonBase =
  "cursor-pointer font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50";

export const buttonPrimary = `${buttonBase} rounded-full bg-navy px-5 py-2.5 text-white hover:bg-navy-light dark:bg-royal dark:hover:bg-royal-dark`;

export const buttonCancel = `${buttonBase} rounded-full bg-muted px-5 py-2.5 text-white hover:bg-muted-dark`;

export const container = "mx-auto w-full max-w-[1400px] px-4 py-5 sm:p-[30px]";

export const card =
  "rounded-[14px] bg-white shadow-[0_4px_12px_rgba(31,58,95,0.1)] dark:bg-slate-800 dark:shadow-none";

export const formCard = `${card} mt-5 p-5`;

export const mutedText = "text-muted dark:text-slate-400";

export const errorText = "text-red-700 dark:text-red-400";

export const categoryStyles: Record<Category, { box: string; icon: string }> = {
  Film: { box: "bg-pastel text-navy dark:bg-sky-900 dark:text-sky-100", icon: "🎬" },
  Series: { box: "bg-violet-200 text-violet-900 dark:bg-violet-900 dark:text-violet-100", icon: "📺" },
  Books: { box: "bg-amber-200 text-amber-900 dark:bg-amber-900 dark:text-amber-100", icon: "📖" },
};