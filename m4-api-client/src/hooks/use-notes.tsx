import { getNotes } from "@/api/notes";
import { Note } from "@/types/note";
import { useEffect, useState } from "react";

export function useNotes() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    async function loadNotes() {
      try {
        const data = await getNotes();
        setNotes(data);
      } catch (e) {
        setErrorMessage("Could not load notes");
      } finally {
        setIsLoading(false);
      }
    }
    loadNotes();
  }, []);

  return { notes, isLoading, errorMessage };
}
