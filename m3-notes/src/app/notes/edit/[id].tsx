import { NotFound } from "@/components/not-found";
import { NoteForm } from "@/components/note-form";
import { useNotes } from "@/context/notes-context";
import { useLocalSearchParams, useRouter } from "expo-router";

export default function Edit() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { notes, updateNote } = useNotes();
  const note = notes.find((t) => t.id === id);

  if (!note) {
    return <NotFound />;
  }

  function handleUpdate(title: string, body: string) {
    updateNote(id, title, body);
    router.back();
  }

  return (
    <NoteForm
      onSave={handleUpdate}
      initialTitle={note.title}
      initialBody={note.body}
    />
  );
}
