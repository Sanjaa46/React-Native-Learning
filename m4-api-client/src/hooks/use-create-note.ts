import { createNote } from "@/api/notes";
import { useMutation } from "@tanstack/react-query";

export function useCreateNote() {
  return useMutation({ mutationFn: createNote });
}
