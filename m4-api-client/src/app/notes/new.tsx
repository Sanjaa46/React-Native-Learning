import { NoteForm } from "@/components/note-form";
import { useCreateNote } from "@/hooks/use-create-note";
import { useRouter } from "expo-router";

export default function NewNote() {
  const router = useRouter();
  const { mutate } = useCreateNote();

  function saveNote(title: string, body: string) {
    mutate({ title, body }, { onSuccess: () => router.back() });
  }

  return <NoteForm onSave={saveNote} />;
}
