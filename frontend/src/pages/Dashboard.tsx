import { useQuery } from "@tanstack/react-query";
import { Activity, BookOpen, Clock, ShieldAlert } from "lucide-react";
import { apiFetch } from "../api/client";
import Skeleton from "../components/Skeleton";

interface DashboardResponse {
  data: {
    counts: {
      total: number;
      available: number;
      borrowed: number;
      reserved: number;
      lost: number;
    };
    mostBorrowed: Array<{ title: string; borrowCount: number }>;
    recentlyAdded: Array<{ id: string; title: string; author: string }>;
    monthly: Array<{ createdAt: string; _count: { _all: number } }>;
  };
}

const Dashboard = () => {
  const { data, isLoading } = useQuery({
    queryKey: ["dashboard"],
    queryFn: () => apiFetch<DashboardResponse>("/api/dashboard"),
  });

  const { data: overdue } = useQuery({
    queryKey: ["overdue"],
    queryFn: () => apiFetch<{ data: Array<{ id: string }> }>("/api/lending/overdue"),
  });

  const counts = data?.data.counts;
  const totalOverdue = overdue?.data.length ?? 0;

  return (
    <div className="space-y-6">
      <section className="grid gap-4 md:grid-cols-4">
        {[
          { label: "Total Books", value: counts?.total ?? 0, icon: BookOpen },
          {
            label: "Available",
            value: counts?.available ?? 0,
            icon: Activity,
          },
          {
            label: "Borrowed",
            value: counts?.borrowed ?? 0,
            icon: Clock,
          },
          { label: "Overdue", value: totalOverdue, icon: ShieldAlert },
        ].map((card) => {
          const Icon = card.icon;
          return (
            <div key={card.label} className="card p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-ink-400">{card.label}</p>
                  <p className="text-2xl font-semibold">{card.value}</p>
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-ink-100 text-ink-600 dark:bg-ink-700 dark:text-ink-200">
                  <Icon className="h-5 w-5" />
                </div>
              </div>
            </div>
          );
        })}
      </section>

      <section className="grid gap-6 lg:grid-cols-[2fr_1fr]">
        <div className="card p-6">
          <h2 className="text-lg font-semibold">Reading trend</h2>
          {isLoading ? (
            <Skeleton lines={4} />
          ) : (
            <div className="mt-4 grid gap-3">
              {data?.data.monthly.slice(0, 6).map((entry) => (
                <div key={entry.createdAt} className="flex items-center gap-3">
                  <span className="w-28 text-xs text-ink-400">
                    {new Date(entry.createdAt).toLocaleDateString()}
                  </span>
                  <div className="h-2 flex-1 rounded-full bg-ink-100 dark:bg-ink-700">
                    <div
                      className="h-2 rounded-full bg-ink-900 dark:bg-ink-200"
                      style={{ width: `${Math.min(entry._count._all * 10, 100)}%` }}
                    />
                  </div>
                  <span className="text-xs text-ink-500">{entry._count._all}</span>
                </div>
              ))}
            </div>
          )}
        </div>
        <div className="card p-6">
          <h2 className="text-lg font-semibold">Most borrowed</h2>
          <div className="mt-4 space-y-3">
            {isLoading ? (
              <Skeleton lines={5} />
            ) : (
              data?.data.mostBorrowed.map((book) => (
                <div key={book.title} className="flex items-center justify-between text-sm">
                  <span>{book.title}</span>
                  <span className="rounded-full bg-ink-100 px-2 py-1 text-xs text-ink-500 dark:bg-ink-700 dark:text-ink-200">
                    {book.borrowCount}x
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
      </section>

      <section className="card p-6">
        <h2 className="text-lg font-semibold">Recently added</h2>
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          {isLoading ? (
            <Skeleton lines={3} />
          ) : (
            data?.data.recentlyAdded.map((book) => (
              <div key={book.id} className="rounded-2xl border border-ink-100 p-4 text-sm dark:border-ink-700">
                <p className="font-medium">{book.title}</p>
                <p className="text-xs text-ink-400">{book.author}</p>
              </div>
            ))
          )}
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
