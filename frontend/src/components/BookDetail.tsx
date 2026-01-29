interface LendingHistoryItem {
  id: string;
  borrowedAt: string;
  dueAt: string;
  returnedAt?: string | null;
  borrower?: {
    name: string;
  };
}

interface BookDetailProps {
  book: {
    id: string;
    title: string;
    author: string;
    category: string;
    language: string;
    publishYear: number;
    status: string;
    rating?: number | null;
    coverImage?: string | null;
    description?: string | null;
    tags?: string[] | null;
    lendings?: LendingHistoryItem[];
  };
}

const BookDetail = ({ book }: BookDetailProps) => {
  const cover = book.coverImage ||
    "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?auto=format&fit=crop&w=400&q=80";

  return (
    <div className="card grid gap-6 p-6 lg:grid-cols-[240px_1fr]">
      <div className="flex flex-col gap-4">
        <img
          src={cover}
          alt={`${book.title} cover`}
          className="h-64 w-full rounded-2xl object-cover shadow-card"
        />
        <div className="rounded-2xl bg-ink-100/70 px-4 py-3 text-sm text-ink-600 dark:bg-ink-700/40 dark:text-ink-200">
          <p className="font-medium">Status</p>
          <p className="text-lg font-semibold capitalize">{book.status}</p>
        </div>
      </div>
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-semibold">{book.title}</h2>
          <p className="text-sm text-ink-500 dark:text-ink-300">
            {book.author} · {book.publishYear}
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          <div>
            <p className="text-xs uppercase tracking-wide text-ink-400">Category</p>
            <p className="font-medium">{book.category}</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-wide text-ink-400">Language</p>
            <p className="font-medium">{book.language}</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-wide text-ink-400">Rating</p>
            <p className="font-medium">{book.rating ?? "—"}</p>
          </div>
        </div>
        <p className="text-sm text-ink-600 dark:text-ink-200">
          {book.description ?? "No description yet."}
        </p>
        <div className="flex flex-wrap gap-2">
          {(book.tags ?? []).map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-ink-100 px-3 py-1 text-xs text-ink-600 dark:bg-ink-700 dark:text-ink-200"
            >
              {tag}
            </span>
          ))}
        </div>
        <div className="border-t border-ink-100 pt-4 dark:border-ink-700">
          <h3 className="text-sm font-semibold">Lending history</h3>
          <div className="mt-3 space-y-3">
            {(book.lendings ?? []).length === 0 && (
              <p className="text-sm text-ink-400">No lending history.</p>
            )}
            {(book.lendings ?? []).map((item) => (
              <div
                key={item.id}
                className="flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-ink-50 px-3 py-2 text-sm dark:bg-ink-900"
              >
                <div>
                  <p className="font-medium">{item.borrower?.name ?? "Unknown"}</p>
                  <p className="text-xs text-ink-400">
                    Borrowed {new Date(item.borrowedAt).toLocaleDateString()}
                  </p>
                </div>
                <div className="text-xs text-ink-400">
                  {item.returnedAt
                    ? `Returned ${new Date(item.returnedAt).toLocaleDateString()}`
                    : `Due ${new Date(item.dueAt).toLocaleDateString()}`}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookDetail;
