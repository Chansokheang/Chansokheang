import { useState } from "react";
import { API_URL, apiFetch } from "../api/client";
import { useToastStore } from "../store/toast";
import { useUiStore } from "../store/ui";

const Settings = () => {
  const theme = useUiStore((state) => state.theme);
  const setTheme = useUiStore((state) => state.setTheme);
  const pushToast = useToastStore((state) => state.push);
  const [csvContent, setCsvContent] = useState("");

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold">Settings</h2>
        <p className="text-sm text-ink-500">Personalize your workspace and manage data.</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="card p-6">
          <h3 className="text-lg font-semibold">Appearance</h3>
          <p className="mt-1 text-sm text-ink-500">Toggle between light and dark modes.</p>
          <div className="mt-4 flex gap-3">
            <button
              type="button"
              onClick={() => setTheme("light")}
              className={`rounded-full border px-4 py-2 text-sm ${
                theme === "light"
                  ? "bg-ink-900 text-white border-ink-900"
                  : "border-ink-200 text-ink-600 dark:border-ink-700 dark:text-ink-200"
              }`}
            >
              Light
            </button>
            <button
              type="button"
              onClick={() => setTheme("dark")}
              className={`rounded-full border px-4 py-2 text-sm ${
                theme === "dark"
                  ? "bg-ink-900 text-white border-ink-900"
                  : "border-ink-200 text-ink-600 dark:border-ink-700 dark:text-ink-200"
              }`}
            >
              Dark
            </button>
          </div>
        </div>
        <div className="card p-6">
          <h3 className="text-lg font-semibold">Import / Export</h3>
          <p className="mt-1 text-sm text-ink-500">CSV import and export for your catalog.</p>
          <div className="mt-4 space-y-3">
            <textarea
              value={csvContent}
              onChange={(event) => setCsvContent(event.target.value)}
              className="min-h-[120px] w-full rounded-xl border border-ink-100 px-3 py-2 text-sm dark:border-ink-700 dark:bg-ink-900"
              placeholder="Paste CSV content here to import"
            />
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={async () => {
                  if (!csvContent) return;
                  try {
                    await apiFetch("/api/books/import", {
                      method: "POST",
                      body: JSON.stringify({ csv: csvContent }),
                    });
                    pushToast({
                      title: "Import complete",
                      description: "Books have been added to your catalog.",
                      variant: "success",
                    });
                    setCsvContent("");
                  } catch (error) {
                    pushToast({
                      title: "Import failed",
                      description: (error as Error).message,
                      variant: "error",
                    });
                  }
                }}
                className="rounded-full bg-ink-900 px-4 py-2 text-sm font-semibold text-white shadow-card hover:bg-ink-700"
              >
                Import CSV
              </button>
              <button
                type="button"
                onClick={() => {
                  window.open(`${API_URL}/api/books/export`, "_blank");
                }}
                className="rounded-full border border-ink-200 px-4 py-2 text-sm text-ink-600 hover:bg-ink-100 dark:border-ink-700 dark:text-ink-200"
              >
                Export CSV
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
