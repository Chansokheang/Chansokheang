import { useState } from "react";
import type { BookInput } from "@shared/schemas/book";

interface BookFormProps {
  initial?: Partial<BookInput>;
  onSubmit: (values: BookInput) => void;
  submitting?: boolean;
}

const BookForm = ({ initial, onSubmit, submitting }: BookFormProps) => {
  const [values, setValues] = useState<BookInput>({
    title: initial?.title ?? "",
    author: initial?.author ?? "",
    isbn: initial?.isbn ?? "",
    category: initial?.category ?? "",
    language: initial?.language ?? "",
    publisher: initial?.publisher ?? "",
    publishYear: initial?.publishYear ?? new Date().getFullYear(),
    pages: initial?.pages ?? 0,
    format: initial?.format ?? "paperback",
    tags: initial?.tags ?? [],
    description: initial?.description ?? "",
    coverImage: initial?.coverImage ?? "",
    status: initial?.status ?? "available",
    rating: initial?.rating ?? 4,
    notes: initial?.notes ?? "",
  });

  const update = (key: keyof BookInput, value: BookInput[keyof BookInput]) => {
    setValues((current) => ({ ...current, [key]: value }));
  };

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit({
          ...values,
          tags: values.tags.filter((tag) => tag.length > 0),
          pages: values.pages ? Number(values.pages) : null,
          isbn: values.isbn || null,
          publisher: values.publisher || null,
          description: values.description || null,
          coverImage: values.coverImage || null,
          notes: values.notes || null,
        });
      }}
      className="card grid gap-4 p-6"
    >
      <div className="grid gap-4 md:grid-cols-2">
        <label className="grid gap-2 text-sm">
          Title
          <input
            value={values.title}
            onChange={(event) => update("title", event.target.value)}
            className="rounded-xl border border-ink-100 px-3 py-2 dark:border-ink-700 dark:bg-ink-900"
            required
          />
        </label>
        <label className="grid gap-2 text-sm">
          Author
          <input
            value={values.author}
            onChange={(event) => update("author", event.target.value)}
            className="rounded-xl border border-ink-100 px-3 py-2 dark:border-ink-700 dark:bg-ink-900"
            required
          />
        </label>
        <label className="grid gap-2 text-sm">
          ISBN
          <input
            value={values.isbn ?? ""}
            onChange={(event) => update("isbn", event.target.value)}
            className="rounded-xl border border-ink-100 px-3 py-2 dark:border-ink-700 dark:bg-ink-900"
          />
        </label>
        <label className="grid gap-2 text-sm">
          Category
          <input
            value={values.category}
            onChange={(event) => update("category", event.target.value)}
            className="rounded-xl border border-ink-100 px-3 py-2 dark:border-ink-700 dark:bg-ink-900"
            required
          />
        </label>
        <label className="grid gap-2 text-sm">
          Language
          <input
            value={values.language}
            onChange={(event) => update("language", event.target.value)}
            className="rounded-xl border border-ink-100 px-3 py-2 dark:border-ink-700 dark:bg-ink-900"
            required
          />
        </label>
        <label className="grid gap-2 text-sm">
          Publisher
          <input
            value={values.publisher ?? ""}
            onChange={(event) => update("publisher", event.target.value)}
            className="rounded-xl border border-ink-100 px-3 py-2 dark:border-ink-700 dark:bg-ink-900"
          />
        </label>
        <label className="grid gap-2 text-sm">
          Publish Year
          <input
            type="number"
            value={values.publishYear}
            onChange={(event) => update("publishYear", Number(event.target.value))}
            className="rounded-xl border border-ink-100 px-3 py-2 dark:border-ink-700 dark:bg-ink-900"
          />
        </label>
        <label className="grid gap-2 text-sm">
          Pages
          <input
            type="number"
            value={values.pages ?? 0}
            onChange={(event) => update("pages", Number(event.target.value))}
            className="rounded-xl border border-ink-100 px-3 py-2 dark:border-ink-700 dark:bg-ink-900"
          />
        </label>
        <label className="grid gap-2 text-sm">
          Format
          <select
            value={values.format}
            onChange={(event) => update("format", event.target.value as BookInput["format"])}
            className="rounded-xl border border-ink-100 px-3 py-2 dark:border-ink-700 dark:bg-ink-900"
          >
            <option value="paperback">Paperback</option>
            <option value="hardcover">Hardcover</option>
            <option value="ebook">Ebook</option>
          </select>
        </label>
        <label className="grid gap-2 text-sm">
          Status
          <select
            value={values.status}
            onChange={(event) => update("status", event.target.value as BookInput["status"])}
            className="rounded-xl border border-ink-100 px-3 py-2 dark:border-ink-700 dark:bg-ink-900"
          >
            <option value="available">Available</option>
            <option value="borrowed">Borrowed</option>
            <option value="reserved">Reserved</option>
            <option value="lost">Lost</option>
          </select>
        </label>
        <label className="grid gap-2 text-sm">
          Rating
          <input
            type="range"
            min={1}
            max={5}
            value={values.rating ?? 3}
            onChange={(event) => update("rating", Number(event.target.value))}
          />
        </label>
      </div>
      <label className="grid gap-2 text-sm">
        Tags (comma separated)
        <input
          value={values.tags.join(", ")}
          onChange={(event) =>
            update(
              "tags",
              event.target.value
                .split(",")
                .map((tag) => tag.trim())
            )
          }
          className="rounded-xl border border-ink-100 px-3 py-2 dark:border-ink-700 dark:bg-ink-900"
        />
      </label>
      <label className="grid gap-2 text-sm">
        Cover Image URL
        <input
          value={values.coverImage ?? ""}
          onChange={(event) => update("coverImage", event.target.value)}
          className="rounded-xl border border-ink-100 px-3 py-2 dark:border-ink-700 dark:bg-ink-900"
        />
      </label>
      <label className="grid gap-2 text-sm">
        Description
        <textarea
          value={values.description ?? ""}
          onChange={(event) => update("description", event.target.value)}
          className="min-h-[120px] rounded-xl border border-ink-100 px-3 py-2 dark:border-ink-700 dark:bg-ink-900"
        />
      </label>
      <label className="grid gap-2 text-sm">
        Notes
        <textarea
          value={values.notes ?? ""}
          onChange={(event) => update("notes", event.target.value)}
          className="min-h-[80px] rounded-xl border border-ink-100 px-3 py-2 dark:border-ink-700 dark:bg-ink-900"
        />
      </label>
      <div className="flex justify-end">
        <button
          type="submit"
          disabled={submitting}
          className="rounded-full bg-ink-900 px-6 py-2 text-sm font-semibold text-white shadow-card hover:bg-ink-700 disabled:opacity-60"
        >
          {submitting ? "Saving..." : "Save Book"}
        </button>
      </div>
    </form>
  );
};

export default BookForm;
