import { getNote } from "@/api/notes";
import { useQuery } from "@tanstack/react-query";

export function useNote(id: string) {
  const { data, isPending, error, refetch, isRefetching } = useQuery({
    queryKey: ["notes", id],
    queryFn: () => getNote(id),
    staleTime: 60 * 1000,
  });

  const note = data ?? null;
  const errorMessage = error?.message;
  const isLoading = isPending;

  return { note, isLoading, errorMessage, refetch, isRefetching };
}
