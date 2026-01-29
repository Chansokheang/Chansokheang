import { useMutation, useQuery } from "@tanstack/react-query";
import { useParams } from "react-router-dom";
import type { BookInput } from "@shared/schemas/book";
import { apiFetch } from "../api/client";
import BookDetail from "../components/BookDetail";
import BookForm from "../components/BookForm";
import Skeleton from "../components/Skeleton";
import { useToastStore } from "../store/toast";

interface BookResponse {
  data: BookInput & {
    id: string;
    lendings?: Array<{
      id: string;
      borrowedAt: string;
      dueAt: string;
      returnedAt?: string | null;
      borrower?: { name: string };
    }>;
  };
}

const BookDetailPage = () => {
  const { id } = useParams();
  const pushToast = useToastStore((state) => state.push);

  const { data, isLoading, refetch } = useQuery({
    queryKey: ["book", id],
    queryFn: () => apiFetch<BookResponse>(`/api/books/${id}`),
    enabled: Boolean(id),
  });

  const mutation = useMutation({
    mutationFn: (payload: BookInput) =>
      apiFetch(`/api/books/${id}`, {
        method: "PATCH",
        body: JSON.stringify(payload),
      }),
    onSuccess: () => {
      pushToast({
        title: "Book updated",
        description: "Changes saved successfully.",
        variant: "success",
      });
      refetch();
    },
    onError: (error) => {
      pushToast({
        title: "Failed to update",
        description: (error as Error).message,
        variant: "error",
      });
    },
  });

  if (isLoading || !data) {
    return <Skeleton lines={6} />;
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold">Book details</h2>
        <p className="text-sm text-ink-500">Review metadata, lending history, and notes.</p>
      </div>
      <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
        <BookDetail book={data.data} />
        <BookForm
          initial={data.data}
          onSubmit={(values) => mutation.mutate(values)}
          submitting={mutation.isPending}
        />
      </div>
    </div>
  );
};

export default BookDetailPage;
