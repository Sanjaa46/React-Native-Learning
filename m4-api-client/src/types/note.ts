export type Note = { id: number; title: string; body: string };
export type CreateNoteRequest = { title: string; body: string };
export type UpdateNoteRequest = { id: string; title: string; body: string };
