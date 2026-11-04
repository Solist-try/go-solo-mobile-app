import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import { Body, Card, Empty, Screen, TextLink, Title, TopBar } from "@/components/ui";
import { formatDay } from "@/domain/format";
import { defaultNoteChoice, noteAllowed, noteChoiceKey, parseNoteChoice, type NoteChoice } from "@/domain/note-prefs";
import { useCommunity } from "@/state/community";

export default function Notifications() {
  const { shell, user, markNotifications } = useCommunity();
  const [choice, setChoice] = useState<NoteChoice>(defaultNoteChoice());
  useEffect(() => {
    if (!user) return;
    void AsyncStorage.getItem(noteChoiceKey(user.id)).then((raw) => setChoice(parseNoteChoice(raw)));
  }, [user]);
  const notes = shell.world.notifications.filter((item) => item.userId === user?.id && noteAllowed(choice, item.href ?? ""));
  return (
    <Screen>
      <TopBar back title="Notes" />
      <Title>The things the house wants you to see.</Title>
      {notes.length === 0 ? <Empty>No notes have been left yet.</Empty> : null}
      {notes.map((note) => (
        <Card key={note.id}>
          <Body>{note.body}</Body>
          <Body>{formatDay(note.createdAt)}</Body>
        </Card>
      ))}
      <TextLink label="Mark read" onPress={() => void markNotifications()} />
      <TextLink label="Notification settings" onPress={() => router.push("/settings")} />
    </Screen>
  );
}
