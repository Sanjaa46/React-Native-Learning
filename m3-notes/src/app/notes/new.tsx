import { NoteForm } from "@/components/note-form";
import { useNotes } from "@/context/notes-context";
import { useRouter } from "expo-router";

export default function NewNote() {
  const router = useRouter();
  const { addNote } = useNotes();

  function saveNote(title: string, body: string) {
    addNote(title, body);
    router.back();
  }

  return <NoteForm onSave={saveNote} />;
}
