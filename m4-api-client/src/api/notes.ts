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

export async function createNote(newNote: CreateNoteRequest): Promise<Note> {
  const response = await fetch(`${API_URL}/notes`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(newNote),
  });

  if (response.status === 400) {
    throw new Error("Missin required fields");
  }

  if (!response.ok) {
    throw new Error("Failed to fetch notes");
  }

  const createdNote: Note = await response.json();
  return createdNote;
}

export async function getNote(id: string): Promise<Note> {
  const response = await fetch(`${API_URL}/notes/${id}`);

  if (response.status === 404) {
    throw new Error("Note not found");
  }

  if (response.status === 400) {
    throw new Error("Note ID is required");
  }

  if (!response.ok) {
    throw new Error("Failed to fetch note");
  }

  const note: Note = await response.json();
  return note;
}
