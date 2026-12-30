import { API_URL } from "@/constants/api";
import { CreateNoteRequest, Note } from "@/types/note";

export async function getNotes(): Promise<Note[]> {
  const response = await fetch(`${API_URL}/notes`);
  if (!response.ok) {
    throw new Error("Failed to fetch notes");
  }
  const data: Note[] = await response.json();
  return data;
}

export async function createNote(
  newNote: CreateNoteRequest,
): Promise<Note | null> {
  const response = await fetch(`${API_URL}/notes`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(newNote),
  });

  if (!response.ok) {
    throw new Error("Failed to fetch notes");
  }

  if (response.status === 400) {
    throw new Error("Missin required fields");
  }

  const createdNote: Note = await response.json();
  return createdNote;
}
