import { useEffect } from "react";
import { useToastStore } from "../store/toast";

const Toast = () => {
  const toasts = useToastStore((state) => state.toasts);
  const remove = useToastStore((state) => state.remove);

  useEffect(() => {
    const timers = toasts.map((toast) =>
      setTimeout(() => remove(toast.id), 4000)
    );
    return () => {
      timers.forEach((timer) => clearTimeout(timer));
    };
  }, [toasts, remove]);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`rounded-2xl px-4 py-3 text-sm shadow-card backdrop-blur border ${
            toast.variant === "success"
              ? "bg-emerald-50 border-emerald-200 text-emerald-900"
              : toast.variant === "error"
              ? "bg-rose-50 border-rose-200 text-rose-900"
              : "bg-white border-ink-100 text-ink-900"
          }`}
        >
          <p className="font-semibold">{toast.title}</p>
          {toast.description && <p className="text-xs">{toast.description}</p>}
        </div>
      ))}
    </div>
  );
};

export default Toast;
