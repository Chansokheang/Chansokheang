import { useMutation, useQuery } from "@tanstack/react-query";
import { useMemo, useState } from "react";
import { apiFetch } from "../api/client";
import Skeleton from "../components/Skeleton";
import { useToastStore } from "../store/toast";

interface LendingRecord {
  id: string;
  borrowedAt: string;
  dueAt: string;
  returnedAt?: string | null;
  book: { id: string; title: string; status: string };
  borrower: { id: string; name: string };
}

interface Book {
  id: string;
  title: string;
  status: string;
}

interface Borrower {
  id: string;
  name: string;
}

const Lending = () => {
  const pushToast = useToastStore((state) => state.push);
  const [borrowForm, setBorrowForm] = useState({
    bookId: "",
    borrowerId: "",
    dueAt: "",
  });

  const { data: activeData, isLoading } = useQuery({
    queryKey: ["lendings", "active"],
    queryFn: () => apiFetch<{ data: LendingRecord[] }>("/api/lending?active=true"),
  });

  const { data: historyData } = useQuery({
    queryKey: ["lendings", "history"],
    queryFn: () => apiFetch<{ data: LendingRecord[] }>("/api/lending?active=false"),
  });

  const { data: overdueData } = useQuery({
    queryKey: ["lendings", "overdue"],
    queryFn: () => apiFetch<{ data: LendingRecord[] }>("/api/lending/overdue"),
  });

  const { data: booksData } = useQuery({
    queryKey: ["books", "available"],
    queryFn: () => apiFetch<{ data: Book[] }>("/api/books?status=available"),
  });

  const { data: borrowersData } = useQuery({
    queryKey: ["borrowers"],
    queryFn: () => apiFetch<{ data: Borrower[] }>("/api/borrowers"),
  });

  const borrowMutation = useMutation({
    mutationFn: () =>
      apiFetch("/api/lending/borrow", {
        method: "POST",
        body: JSON.stringify({
          bookId: borrowForm.bookId,
          borrowerId: borrowForm.borrowerId,
          dueAt: borrowForm.dueAt,
        }),
      }),
    onSuccess: () => {
      pushToast({
        title: "Book borrowed",
        description: "Lending record created.",
        variant: "success",
      });
      setBorrowForm({ bookId: "", borrowerId: "", dueAt: "" });
    },
    onError: (error) => {
      pushToast({
        title: "Borrow failed",
        description: (error as Error).message,
        variant: "error",
      });
    },
  });

  const returnMutation = useMutation({
    mutationFn: (id: string) =>
      apiFetch("/api/lending/return", {
        method: "POST",
        body: JSON.stringify({ lendingId: id }),
      }),
    onSuccess: () => {
      pushToast({
        title: "Book returned",
        description: "Inventory updated successfully.",
        variant: "success",
      });
    },
    onError: (error) => {
      pushToast({
        title: "Return failed",
        description: (error as Error).message,
        variant: "error",
      });
    },
  });

  const activeRecords = activeData?.data ?? [];
  const historyRecords = historyData?.data ?? [];
  const overdueCount = overdueData?.data.length ?? 0;
  const now = useMemo(() => new Date(), []);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold">Lending</h2>
        <p className="text-sm text-ink-500">Track active loans, due dates, and returns.</p>
      </div>

      {overdueCount > 0 && (
        <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800">
          {overdueCount} lending records are overdue. Follow up with borrowers.
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
        <div className="space-y-4">
          <div className="card p-6">
            <h3 className="text-lg font-semibold">Active lendings</h3>
            <div className="mt-4 space-y-3">
              {isLoading ? (
                <Skeleton lines={6} />
              ) : (
                activeRecords.map((record) => {
                  const overdue = new Date(record.dueAt) < now;
                  return (
                    <div
                      key={record.id}
                      className={`flex flex-wrap items-center justify-between gap-3 rounded-2xl border p-4 text-sm ${
                        overdue
                          ? "border-rose-200 bg-rose-50"
                          : "border-ink-100 dark:border-ink-700"
                      }`}
                    >
                      <div>
                        <p className="font-medium">{record.book.title}</p>
                        <p className="text-xs text-ink-400">
                          Borrowed by {record.borrower.name}
                        </p>
                      </div>
                      <div className="text-xs text-ink-400">
                        Due {new Date(record.dueAt).toLocaleDateString()}
                      </div>
                      <button
                        type="button"
                        onClick={() => returnMutation.mutate(record.id)}
                        className="rounded-full border border-ink-200 px-3 py-1 text-xs text-ink-600 hover:bg-ink-100 dark:border-ink-700 dark:text-ink-200"
                      >
                        Mark returned
                      </button>
                    </div>
                  );
                })
              )}
            </div>
          </div>
          <div className="card p-6">
            <h3 className="text-lg font-semibold">History</h3>
            <div className="mt-4 space-y-3">
              {historyRecords.slice(0, 6).map((record) => (
                <div
                  key={record.id}
                  className="flex items-center justify-between rounded-2xl border border-ink-100 p-4 text-sm dark:border-ink-700"
                >
                  <div>
                    <p className="font-medium">{record.book.title}</p>
                    <p className="text-xs text-ink-400">{record.borrower.name}</p>
                  </div>
                  <div className="text-xs text-ink-400">
                    Returned {record.returnedAt ? new Date(record.returnedAt).toLocaleDateString() : "—"}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="card p-6">
          <h3 className="text-lg font-semibold">Borrow a book</h3>
          <form
            className="mt-4 space-y-3"
            onSubmit={(event) => {
              event.preventDefault();
              borrowMutation.mutate();
            }}
          >
            <select
              value={borrowForm.bookId}
              onChange={(event) =>
                setBorrowForm((current) => ({ ...current, bookId: event.target.value }))
              }
              className="w-full rounded-xl border border-ink-100 px-3 py-2 text-sm dark:border-ink-700 dark:bg-ink-900"
              required
            >
              <option value="">Select book</option>
              {(booksData?.data ?? []).map((book) => (
                <option key={book.id} value={book.id}>
                  {book.title}
                </option>
              ))}
            </select>
            <select
              value={borrowForm.borrowerId}
              onChange={(event) =>
                setBorrowForm((current) => ({ ...current, borrowerId: event.target.value }))
              }
              className="w-full rounded-xl border border-ink-100 px-3 py-2 text-sm dark:border-ink-700 dark:bg-ink-900"
              required
            >
              <option value="">Select borrower</option>
              {(borrowersData?.data ?? []).map((borrower) => (
                <option key={borrower.id} value={borrower.id}>
                  {borrower.name}
                </option>
              ))}
            </select>
            <input
              type="date"
              value={borrowForm.dueAt}
              onChange={(event) =>
                setBorrowForm((current) => ({ ...current, dueAt: event.target.value }))
              }
              className="w-full rounded-xl border border-ink-100 px-3 py-2 text-sm dark:border-ink-700 dark:bg-ink-900"
              required
            />
            <button
              type="submit"
              className="w-full rounded-full bg-ink-900 px-4 py-2 text-sm font-semibold text-white shadow-card hover:bg-ink-700"
            >
              Borrow book
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Lending;
