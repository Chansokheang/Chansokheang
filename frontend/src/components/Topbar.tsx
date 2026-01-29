import { Bell, Moon, Search, Sun } from "lucide-react";
import { useUiStore } from "../store/ui";

const Topbar = () => {
  const theme = useUiStore((state) => state.theme);
  const toggleTheme = useUiStore((state) => state.toggleTheme);

  return (
    <header className="sticky top-0 z-20 bg-ink-50/80 dark:bg-ink-900/80 backdrop-blur border-b border-ink-100 dark:border-ink-800">
      <div className="flex flex-wrap items-center justify-between gap-4 px-6 py-4">
        <div>
          <p className="text-sm text-ink-500 dark:text-ink-300">Welcome back,</p>
          <h1 className="text-xl font-semibold">Your Library Workspace</h1>
        </div>
        <div className="flex flex-1 items-center justify-end gap-3">
          <label className="relative w-full max-w-md" aria-label="Search books">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" />
            <input
              type="search"
              placeholder="Search by title, author, ISBN"
              className="w-full rounded-full border border-ink-200 bg-white px-10 py-2 text-sm shadow-sm transition focus:border-ink-400 focus:outline-none dark:border-ink-700 dark:bg-ink-800"
            />
          </label>
          <button
            type="button"
            aria-label="Notifications"
            className="h-10 w-10 rounded-full border border-ink-200 bg-white flex items-center justify-center text-ink-600 shadow-sm hover:bg-ink-100 dark:border-ink-700 dark:bg-ink-800 dark:text-ink-200"
          >
            <Bell className="h-5 w-5" />
          </button>
          <button
            type="button"
            aria-label="Toggle theme"
            onClick={toggleTheme}
            className="h-10 w-10 rounded-full border border-ink-200 bg-white flex items-center justify-center text-ink-600 shadow-sm hover:bg-ink-100 dark:border-ink-700 dark:bg-ink-800 dark:text-ink-200"
          >
            {theme === "dark" ? (
              <Sun className="h-5 w-5" />
            ) : (
              <Moon className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Topbar;
