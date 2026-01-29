import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import type { BookInput } from "@shared/schemas/book";
import { apiFetch } from "../api/client";
import BookForm from "../components/BookForm";
import { useToastStore } from "../store/toast";

const BookNew = () => {
  const navigate = useNavigate();
  const pushToast = useToastStore((state) => state.push);

  const mutation = useMutation({
    mutationFn: (payload: BookInput) =>
      apiFetch("/api/books", {
        method: "POST",
        body: JSON.stringify(payload),
      }),
    onSuccess: () => {
      pushToast({
        title: "Book created",
        description: "Your new book is now in the catalog.",
        variant: "success",
      });
      navigate("/books");
    },
    onError: (error) => {
      pushToast({
        title: "Failed to create book",
        description: (error as Error).message,
        variant: "error",
      });
    },
  });

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold">Add new book</h2>
        <p className="text-sm text-ink-500">Capture detailed metadata for your library.</p>
      </div>
      <BookForm onSubmit={(values) => mutation.mutate(values)} submitting={mutation.isPending} />
    </div>
  );
};

export default BookNew;
