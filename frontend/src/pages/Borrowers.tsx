import { useMutation, useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { apiFetch } from "../api/client";
import EmptyState from "../components/EmptyState";
import Skeleton from "../components/Skeleton";
import { useToastStore } from "../store/toast";

interface Borrower {
  id: string;
  name: string;
  email?: string | null;
  phone?: string | null;
  notes?: string | null;
}

const Borrowers = () => {
  const [form, setForm] = useState({ name: "", email: "", phone: "" });
  const pushToast = useToastStore((state) => state.push);

  const { data, isLoading, refetch } = useQuery({
    queryKey: ["borrowers"],
    queryFn: () => apiFetch<{ data: Borrower[] }>("/api/borrowers"),
  });

  const mutation = useMutation({
    mutationFn: () =>
      apiFetch("/api/borrowers", {
        method: "POST",
        body: JSON.stringify({
          name: form.name,
          email: form.email || null,
          phone: form.phone || null,
          notes: null,
        }),
      }),
    onSuccess: () => {
      pushToast({
        title: "Borrower added",
        description: "New borrower added to the list.",
        variant: "success",
      });
      setForm({ name: "", email: "", phone: "" });
      refetch();
    },
    onError: (error) => {
      pushToast({
        title: "Failed to add borrower",
        description: (error as Error).message,
        variant: "error",
      });
    },
  });

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold">Borrowers</h2>
        <p className="text-sm text-ink-500">Track who borrows from your library.</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
        <div className="card p-6">
          <h3 className="text-lg font-semibold">All borrowers</h3>
          <div className="mt-4 space-y-3">
            {isLoading ? (
              <Skeleton lines={6} />
            ) : data?.data.length === 0 ? (
              <EmptyState
                title="No borrowers yet"
                description="Add someone who can borrow books from your library."
              />
            ) : (
              data?.data.map((borrower) => (
                <div
                  key={borrower.id}
                  className="flex items-center justify-between rounded-2xl border border-ink-100 p-4 text-sm dark:border-ink-700"
                >
                  <div>
                    <p className="font-medium">{borrower.name}</p>
                    <p className="text-xs text-ink-400">{borrower.email ?? borrower.phone}</p>
                  </div>
                  <span className="text-xs text-ink-400">Active</span>
                </div>
              ))
            )}
          </div>
        </div>
        <div className="card p-6">
          <h3 className="text-lg font-semibold">Add borrower</h3>
          <form
            className="mt-4 space-y-3"
            onSubmit={(event) => {
              event.preventDefault();
              mutation.mutate();
            }}
          >
            <input
              value={form.name}
              onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))}
              className="w-full rounded-xl border border-ink-100 px-3 py-2 text-sm dark:border-ink-700 dark:bg-ink-900"
              placeholder="Full name"
              required
            />
            <input
              value={form.email}
              onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
              className="w-full rounded-xl border border-ink-100 px-3 py-2 text-sm dark:border-ink-700 dark:bg-ink-900"
              placeholder="Email"
            />
            <input
              value={form.phone}
              onChange={(event) => setForm((current) => ({ ...current, phone: event.target.value }))}
              className="w-full rounded-xl border border-ink-100 px-3 py-2 text-sm dark:border-ink-700 dark:bg-ink-900"
              placeholder="Phone"
            />
            <button
              type="submit"
              className="w-full rounded-full bg-ink-900 px-4 py-2 text-sm font-semibold text-white shadow-card hover:bg-ink-700"
            >
              Add borrower
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Borrowers;
