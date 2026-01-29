import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { apiFetch } from "../api/client";
import DataTable from "../components/DataTable";
import FilterBar from "../components/FilterBar";
import Modal from "../components/Modal";
import BookDetail from "../components/BookDetail";
import EmptyState from "../components/EmptyState";
import Skeleton from "../components/Skeleton";

interface Book {
  id: string;
  title: string;
  author: string;
  category: string;
  language: string;
  publishYear: number;
  status: string;
  rating?: number | null;
  coverImage?: string | null;
  tags?: string[];
}

const Books = () => {
  const [filters, setFilters] = useState({
    query: "",
    status: "",
    category: "",
    language: "",
  });
  const [selected, setSelected] = useState<Book | null>(null);
  const navigate = useNavigate();

  const queryString = useMemo(() => {
    const params = new URLSearchParams();
    if (filters.query) params.set("query", filters.query);
    if (filters.status) params.set("status", filters.status);
    if (filters.category) params.set("category", filters.category);
    if (filters.language) params.set("language", filters.language);
    return params.toString();
  }, [filters]);

  const { data, isLoading } = useQuery({
    queryKey: ["books", queryString],
    queryFn: () => apiFetch<{ data: Book[] }>(`/api/books?${queryString}`),
  });

  const columns = [
    {
      key: "title",
      header: "Title",
      render: (book: Book) => (
        <div>
          <p className="font-medium">{book.title}</p>
          <p className="text-xs text-ink-400">{book.author}</p>
        </div>
      ),
    },
    {
      key: "category",
      header: "Category",
      render: (book: Book) => book.category,
    },
    {
      key: "language",
      header: "Language",
      render: (book: Book) => book.language,
    },
    {
      key: "status",
      header: "Status",
      render: (book: Book) => (
        <span className="rounded-full bg-ink-100 px-3 py-1 text-xs capitalize text-ink-600 dark:bg-ink-700 dark:text-ink-200">
          {book.status}
        </span>
      ),
    },
    {
      key: "rating",
      header: "Rating",
      render: (book: Book) => book.rating ?? "—",
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold">Books</h2>
          <p className="text-sm text-ink-500">Manage your catalog and lending state.</p>
        </div>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => navigate("/books/new")}
            className="rounded-full bg-ink-900 px-4 py-2 text-sm font-semibold text-white shadow-card hover:bg-ink-700"
          >
            Add new book
          </button>
          <Link
            to="/settings"
            className="rounded-full border border-ink-200 px-4 py-2 text-sm text-ink-600 hover:bg-ink-100 dark:border-ink-700 dark:text-ink-200"
          >
            Import/Export
          </Link>
        </div>
      </div>

      <FilterBar
        query={filters.query}
        status={filters.status}
        category={filters.category}
        language={filters.language}
        onChange={(next) => setFilters((current) => ({ ...current, ...next }))}
      />

      {isLoading ? (
        <Skeleton lines={6} />
      ) : data?.data.length === 0 ? (
        <EmptyState
          title="No books yet"
          description="Add your first book or import a CSV catalog to get started."
        />
      ) : (
        <DataTable
          rows={data?.data ?? []}
          columns={columns}
          onRowClick={(book) => setSelected(book)}
        />
      )}

      <Modal
        open={Boolean(selected)}
        title="Book Overview"
        onClose={() => setSelected(null)}
      >
        {selected && (
          <BookDetail
            book={{
              ...selected,
              lendings: [],
              description: "A curated book description goes here.",
            }}
          />
        )}
      </Modal>
    </div>
  );
};

export default Books;
