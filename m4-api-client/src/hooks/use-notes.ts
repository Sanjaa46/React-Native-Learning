import { getNotes } from "@/api/notes";
import { useQuery } from "@tanstack/react-query";

export function useNotes() {
  const { data, isPending, error, refetch, isRefetching } = useQuery({
    queryKey: ["notes"],
    queryFn: getNotes,
    staleTime: 60 * 1000,
  });
  const notes = data ?? [];
  const errorMessage = error?.message;
  const isLoading = isPending;
  return { notes, isLoading, errorMessage, refetch, isRefetching };
}
