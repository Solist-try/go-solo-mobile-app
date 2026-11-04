export type NoteChoice = {
  conversations: boolean;
  campfire: boolean;
  waypoints: boolean;
  seeds: boolean;
  outThere: boolean;
  community: boolean;
};

export const noteChoiceLabels: { key: keyof NoteChoice; label: string }[] = [
  { key: "conversations", label: "Conversations" },
  { key: "campfire", label: "Campfire" },
  { key: "waypoints", label: "Waypoints" },
  { key: "seeds", label: "Seeds" },
  { key: "outThere", label: "Out There" },
  { key: "community", label: "Community Notes" },
];

export function defaultNoteChoice(): NoteChoice {
  return { conversations: true, campfire: true, waypoints: true, seeds: true, outThere: true, community: true };
}

export function noteChoiceKey(userId: string): string {
  return `gosolo.note-choice.${userId}`;
}

export function parseNoteChoice(raw: string | null): NoteChoice {
  const choice = defaultNoteChoice();
  if (!raw) return choice;
  try {
    const parsed = JSON.parse(raw) as Partial<NoteChoice>;
    (Object.keys(choice) as (keyof NoteChoice)[]).forEach((key) => {
      if (typeof parsed[key] === "boolean") choice[key] = parsed[key];
    });
  } catch {
    return defaultNoteChoice();
  }
  return choice;
}

export function noteRoom(href: string): keyof NoteChoice {
  const path = href.toLowerCase();
  if (path.includes("conversation")) return "conversations";
  if (path.includes("campfire")) return "campfire";
  if (path.includes("waypoint")) return "waypoints";
  if (path.includes("seed") || path.includes("growing") || path.includes("skill")) return "seeds";
  if (path.includes("out-there") || path.includes("story")) return "outThere";
  return "community";
}

export function noteAllowed(choice: NoteChoice, href: string): boolean {
  return choice[noteRoom(href)];
}
