import { BookOpen } from "lucide-react";

const EmptyState = ({ title, description }: { title: string; description: string }) => {
  return (
    <div className="card flex flex-col items-center gap-3 p-10 text-center">
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-ink-100 text-ink-600 dark:bg-ink-700 dark:text-ink-200">
        <BookOpen className="h-6 w-6" />
      </div>
      <div>
        <h3 className="text-lg font-semibold">{title}</h3>
        <p className="text-sm text-ink-500 dark:text-ink-300">{description}</p>
      </div>
    </div>
  );
};

export default EmptyState;
