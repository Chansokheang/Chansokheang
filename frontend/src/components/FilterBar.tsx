interface FilterBarProps {
  query: string;
  status: string;
  category: string;
  language: string;
  onChange: (filters: Partial<FilterBarProps>) => void;
}

const FilterBar = ({ query, status, category, language, onChange }: FilterBarProps) => {
  return (
    <div className="card flex flex-wrap gap-3 p-4">
      <input
        value={query}
        onChange={(event) => onChange({ query: event.target.value })}
        placeholder="Search title, author, ISBN, tags"
        className="w-full flex-1 min-w-[200px] rounded-xl border border-ink-100 bg-white px-4 py-2 text-sm focus:border-ink-400 focus:outline-none dark:border-ink-700 dark:bg-ink-900"
        aria-label="Search books"
      />
      <select
        value={status}
        onChange={(event) => onChange({ status: event.target.value })}
        className="rounded-xl border border-ink-100 bg-white px-4 py-2 text-sm dark:border-ink-700 dark:bg-ink-900"
        aria-label="Filter by status"
      >
        <option value="">All statuses</option>
        <option value="available">Available</option>
        <option value="borrowed">Borrowed</option>
        <option value="reserved">Reserved</option>
        <option value="lost">Lost</option>
      </select>
      <input
        value={category}
        onChange={(event) => onChange({ category: event.target.value })}
        placeholder="Category"
        className="rounded-xl border border-ink-100 bg-white px-4 py-2 text-sm dark:border-ink-700 dark:bg-ink-900"
        aria-label="Filter by category"
      />
      <input
        value={language}
        onChange={(event) => onChange({ language: event.target.value })}
        placeholder="Language"
        className="rounded-xl border border-ink-100 bg-white px-4 py-2 text-sm dark:border-ink-700 dark:bg-ink-900"
        aria-label="Filter by language"
      />
    </div>
  );
};

export default FilterBar;
