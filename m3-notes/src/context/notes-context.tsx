import { Note, notesData } from "@/constants/notes";
import { createContext, ReactNode, useContext, useState } from "react";

type NoteContextType = { notes: Note[] };

const NoteContext = createContext<NoteContextType | null>(null);

export function NoteProvider({ children }: { children: ReactNode }) {
  const [notes, setNotes] = useState<Note[]>(notesData);
  return <NoteContext value={{ notes }}>{children}</NoteContext>;
}

export function useNotes() {
  const note = useContext(NoteContext);
  if (!note) throw new Error("useNote needs NoteProvider");
  return note;
}
