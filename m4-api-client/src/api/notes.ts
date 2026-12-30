import { API_URL } from "@/constants/api";
import { Note } from "@/types/note";

export async function getNotes(): Promise<Note[]> {
  const response = await fetch(`${API_URL}/notes`);
  if (!response.ok) {
    throw new Error("Failed to fetch notes");
  }
  const data: Note[] = await response.json();
  return data;
}
