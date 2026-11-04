export type LetterDraft = { subject: string; body: string };

export function subjectProblem(subject: string): string {
  return subject.trim() ? "" : "Please add a short subject.";
}

export function packLetter(draft: LetterDraft): string {
  return JSON.stringify({ subject: draft.subject, body: draft.body });
}

export function unpackLetter(stored: string): LetterDraft {
  if (!stored) return { subject: "", body: "" };
  try {
    const parsed = JSON.parse(stored) as { subject?: unknown; body?: unknown };
    if (parsed && typeof parsed.body === "string") {
      return { subject: typeof parsed.subject === "string" ? parsed.subject : "", body: parsed.body };
    }
  } catch {
    // Older drafts stored the letter by itself.
  }
  return { subject: "", body: stored };
}
