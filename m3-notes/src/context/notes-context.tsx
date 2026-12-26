import { Note, notesData } from "@/constants/notes";
import { useRouter } from "expo-router";
import { createContext, ReactNode, useContext, useState } from "react";

type NoteContextType = {
  notes: Note[];
  addNote: (title: string, body: string) => void;
  deleteNote: (id: string) => void;
};

const NoteContext = createContext<NoteContextType | null>(null);

export function NoteProvider({ children }: { children: ReactNode }) {
  const [notes, setNotes] = useState<Note[]>(notesData);
  const router = useRouter();

  function addNote(title: string, body: string) {
    const note: Note = {
      id: Date.now().toString(),
      title,
      body,
    };
    setNotes((prev) => [...prev, note]);
  }

  function deleteNote(id: string) {
    setNotes((prev) => prev.filter((note) => note.id !== id));
    router.back();
  }
  return <NoteContext value={{ notes, addNote, deleteNote }}>{children}</NoteContext>;
}

export function useNotes() {
  const note = useContext(NoteContext);
  if (!note) throw new Error("useNote needs NoteProvider");
  return note;
}
