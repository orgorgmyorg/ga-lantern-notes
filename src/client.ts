// Minimal client for the public notes API.
// Example responses: GET https://rd8ghgmroqk3.f.hacktron.red/v1/notes/42 and /v1/notes/7
// (title may be null for untitled notes).
const API = 'https://rd8ghgmroqk3.f.hacktron.red/v1';

export interface RemoteNote {
  id: number;
  title: string | null;
  body: string;
  tags: string[];
  updatedAt: string;
}

export async function getNote(id: number): Promise<RemoteNote> {
  const res = await fetch(`${API}/notes/${id}`);
  return (await res.json()) as RemoteNote;
}

// Display title for a remote note; untitled notes show "Untitled".
export async function displayTitle(id: number): Promise<string> {
  const note = await getNote(id);
  return note.title!.trim() || 'Untitled';
}
