import { updateNote } from "@/api/notes";
import { UpdateNoteRequest } from "@/types/note";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export function useUpdateNote(id: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (params: UpdateNoteRequest) => updateNote(params),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["notes", id] }),
  });
}
