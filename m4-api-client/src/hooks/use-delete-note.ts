import { deleteNote } from "@/api/notes";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export function useDeleteNote(id: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => deleteNote(id),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["notes"], exact: true }),
  });
}
