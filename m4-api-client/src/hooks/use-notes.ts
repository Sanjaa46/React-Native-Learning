import { getNotes } from "@/api/notes";
import { useFetch } from "@/hooks/use-fetch";

export function useNotes() {
  const { data, isLoading, errorMessage } = useFetch(getNotes);
  const notes = data ?? [];
  return { notes, isLoading, errorMessage };
}
