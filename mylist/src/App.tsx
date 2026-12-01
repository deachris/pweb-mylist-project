import { BrowserRouter, NavLink, Route, Routes } from "react-router";
import { useTheme } from "./hooks/useTheme";
import ItemsPage from "./pages/ItemsPage";
import { container, mutedText } from "./styles";
import type { Category } from "./types";

const pages: { path: string; label: string; category?: Category }[] = [
  { path: "/", label: "All" },
  { path: "/film", label: "Film", category: "Film" },
  { path: "/series", label: "Series", category: "Series" },
  { path: "/books", label: "Books", category: "Books" },
];

export default function App() {
  const { isDark, toggle } = useTheme();

  return (
    <BrowserRouter>
      <main className="min-h-screen w-full">
        <div className="sticky top-0 z-10 flex flex-col items-center justify-between gap-4 bg-navy px-4 py-4 text-white shadow-md sm:flex-row sm:px-[30px] dark:bg-slate-950">
          <div className="font-serif text-[26px] font-bold tracking-wide sm:text-3xl">MyLIST</div>
          <div className="flex items-center gap-2 sm:gap-3">
            <nav className="flex items-center gap-1 font-serif text-base sm:gap-2 sm:text-xl" aria-label="Kategori">
              {pages.map((page) => (
                <NavLink
                  key={page.path}
                  to={page.path}
                  end
                  className={({ isActive }) =>
                    `rounded-full px-3 py-1.5 transition-colors hover:bg-white hover:text-navy sm:px-4 ${
                      isActive ? "bg-white text-navy" : ""
                    }`
                  }
                >
                  {page.label}
                </NavLink>
              ))}
            </nav>
            <button
              type="button"
              onClick={toggle}
              aria-label={isDark ? "Ganti ke tema terang" : "Ganti ke tema gelap"}
              className="cursor-pointer rounded-full bg-white/10 px-3 py-1.5 text-lg transition-colors hover:bg-white/20"
            >
              {isDark ? "☀︎" : "☽"}
            </button>
          </div>
        </div>

        <Routes>
          {pages.map((page) => (
            <Route
              key={page.path}
              path={page.path}
              element={<ItemsPage key={page.label} category={page.category} />}
            />
          ))}
          <Route
            path="*"
            element={
              <div className={container}>
                <p className={`text-center ${mutedText}`}>Halaman tidak ditemukan.</p>
              </div>
            }
          />
        </Routes>
      </main>
    </BrowserRouter>
  );
}