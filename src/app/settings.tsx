import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useState } from "react";
import { Body, Button, Choice, ErrorNote, Muted, Screen, Title, TopBar } from "@/components/ui";
import { defaultNoteChoice, noteChoiceKey, noteChoiceLabels, parseNoteChoice, type NoteChoice } from "@/domain/note-prefs";
import { useCommunity } from "@/state/community";

export default function Settings() {
  const community = useCommunity();
  const user = community.user;
  const [error, setError] = useState("");
  const [choice, setChoice] = useState<NoteChoice>(defaultNoteChoice());
  useEffect(() => {
    if (!user) return;
    void AsyncStorage.getItem(noteChoiceKey(user.id)).then((raw) => setChoice(parseNoteChoice(raw)));
  }, [user]);
  if (!user) return null;
  const preference = user.communicationPreference;

  return (
    <Screen>
      <TopBar back title="Settings" />
      <Title>Settings</Title>
      <Body>A few quiet controls.</Body>
      <Muted>Who may start a conversation</Muted>
      <Choice label="Anyone can start a conversation with me" selected={preference === "anyone"} onPress={() => void community.setCommunication("anyone")} />
      <Choice label="Only through shared context" hint="Recommended" selected={preference === "contextual"} onPress={() => void community.setCommunication("contextual")} />
      <Choice label="No private conversations at this time" selected={preference === "none"} onPress={() => void community.setCommunication("none")} />
      <Muted>Show location on your garden</Muted>
      <Button label={user.showLocation ? "Location is visible" : "Location is hidden"} tone="quiet" onPress={() => void community.updateProfile({ showLocation: !user.showLocation })} />
      <Button label={user.showWaypoints ? "Waypoints are visible" : "Waypoints are hidden"} tone="quiet" onPress={() => void community.updateProfile({ showWaypoints: !user.showWaypoints })} />
      <Muted>Notes on this phone</Muted>
      <Body>Choose which rooms can leave a note here. Nothing in this list tries to bring you back.</Body>
      {noteChoiceLabels.map((item) => (
        <Button
          key={item.key}
          label={choice[item.key] ? `${item.label} is on` : `${item.label} is off`}
          tone="quiet"
          onPress={() => {
            const next = { ...choice, [item.key]: !choice[item.key] };
            setChoice(next);
            void AsyncStorage.setItem(noteChoiceKey(user.id), JSON.stringify(next));
          }}
        />
      ))}
      <Muted>Phone alerts are not sent, and this app does not ask for notification permission. A note names the person and the room. It never includes a letter or a seed.</Muted>
      <Title>People you have blocked</Title>
      {community.shell.world.blocks.filter((block) => block.blockerId === user.id).map((block) => (
        <Button key={block.id} label={`Unblock ${community.nameOf(block.blockedId)}`} tone="quiet" onPress={() => void community.unblock(block.blockedId)} />
      ))}
      <Button label="Show hidden welcome notes again" tone="quiet" onPress={() => void community.revealPins()} />
      <ErrorNote>{error}</ErrorNote>
    </Screen>
  );
}
