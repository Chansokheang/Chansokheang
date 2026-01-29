export const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:4000";

export const apiFetch = async <T>(path: string, options?: RequestInit) => {
  const response = await fetch(`${API_URL}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...(options?.headers ?? {}),
    },
    ...options,
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.error ?? "Request failed");
  }
  return response.json() as Promise<T>;
};
