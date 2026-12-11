import { useEffect, useRef } from "react";
import { useCommunity } from "@/state/community";

/** Opening the item a note points at marks that note read. Mark read, with no path, still clears the list. */
export function useNoteRead(href?: string) {
  const { markNotifications } = useCommunity();
  const mark = useRef(markNotifications);
  mark.current = markNotifications;
  useEffect(() => {
    if (!href) return;
    void mark.current(href);
  }, [href]);
}
