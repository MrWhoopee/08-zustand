import { NoteTag, Note, CreateNoteParams } from "@/types/note";
import axios from "axios";

export const api = axios.create({
  baseURL: "https://notehub-public.goit.study/api",
  headers: {
    Authorization: `Bearer ${process.env.NEXT_PUBLIC_NOTEHUB_TOKEN}`,
  },
});

interface SearchProps {
  search?: string;
  tag?: NoteTag;
  page?: number;
  perPage?: number;
  sortBy?: "created" | "updated";
}

export interface FetchNotesResponse {
  notes: Note[];
  totalPages: number;
}
export async function fetchNotes(
  params: SearchProps
): Promise<FetchNotesResponse> {
  const res = await api.get<FetchNotesResponse>("/notes", { params });
  return res.data;
}

export async function createNote(note: CreateNoteParams): Promise<Note> {
  const res = await api.post<Note>("/notes", note);
  return res.data;
}

export async function deleteNote(id: string): Promise<Note> {
  const res = await api.delete<Note>(`/notes/${id}`);
  return res.data;
}

export async function fetchNoteById(id: string): Promise<Note> {
  const res = await api.get<Note>(`/notes/${id}`);
  return res.data;
}
