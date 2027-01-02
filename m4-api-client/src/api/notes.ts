import { API_URL } from "@/constants/api";
import { CreateNoteRequest, Note, UpdateNoteRequest } from "@/types/note";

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
    throw new Error("Missing required fields");
  }

  if (!response.ok) {
    throw new Error("Failed to create notes");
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

export async function updateNote({
  id,
  title,
  body,
}: UpdateNoteRequest): Promise<Note> {
  const response = await fetch(`${API_URL}/notes/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      title: title,
      body: body,
    }),
  });

  if (response.status === 400) {
    throw new Error("Missing required fields");
  }

  if (response.status === 404) {
    throw new Error("Note not found");
  }

  if (!response.ok) {
    throw new Error("Failed to update note");
  }

  const data = await response.json();

  return data;
}

export async function deleteNote(id: string): Promise<void> {
  const response = await fetch(`${API_URL}/notes/${id}`, {
    method: "DELETE",
  });

  if (response.status === 404) {
    throw new Error("Note not found");
  }

  if (!response.ok) {
    throw new Error("Failed to delete note");
  }
}
