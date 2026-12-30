import { getNotes } from "@/api/notes";
import { useQuery } from "@tanstack/react-query";

export function useNotes() {
  const { data, isPending, error } = useQuery({
    queryKey: ["notes"],
    queryFn: getNotes,
  });
  const notes = data ?? [];
  const errorMessage = error?.message;
  const isLoading = isPending;
  return { notes, isLoading, errorMessage };
}
