import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useRef, useState } from "react";
import { Body, Button, ErrorNote, Field, Muted, Screen, Title, TopBar } from "@/components/ui";
import { contactBetween } from "@/domain/contact";
import { packLetter, subjectProblem, unpackLetter } from "@/domain/letter";
import { useCommunity } from "@/state/community";

export default function NewConversation() {
  const { member } = useLocalSearchParams<{ member: string }>();
  const community = useCommunity();
  const [subject, setSubject] = useState("");
  const [note, setNote] = useState("");
  const [error, setError] = useState("");
  const [kept, setKept] = useState(false);
  const loaded = useRef(false);
  const decision = community.user && member ? contactBetween(community.shell.world, community.user.id, member) : null;
  const draftKind = member ? `conversation:new:${member}` : "";

  useEffect(() => {
    if (!draftKind || loaded.current) return;
    loaded.current = true;
    const stored = unpackLetter(community.draft(draftKind));
    setSubject(stored.subject);
    setNote(stored.body);
  }, [community, draftKind]);

  return (
    <Screen>
      <TopBar back title="Conversation" />
      <Title>A letter</Title>
      <Body>{decision?.allowed ? `To ${community.nameOf(member)}.` : decision?.message}</Body>
      <Field label="Subject" value={subject} onChangeText={setSubject} placeholder="What would you like to talk about?" />
      <Field label="Letter" value={note} onChangeText={setNote} placeholder="A few words, or a longer letter." multiline roomy />
      <Muted>A short note is enough. **bold**, *italic*, a line starting with - or &gt;, and a plain link. No photos in a conversation.</Muted>
      <ErrorNote>{error}</ErrorNote>
      {kept ? <Muted>Draft saved on this phone. It has not been sent, and no one is notified.</Muted> : null}
      <Button
        label="Save draft"
        tone="quiet"
        disabled={!draftKind}
        onPress={() => {
          if (!draftKind) return;
          void community.saveDraft(draftKind, packLetter({ subject, body: note }));
          setKept(true);
          setError("");
        }}
      />
      <Button
        label="Delete draft"
        tone="quiet"
        disabled={!draftKind}
        onPress={() => {
          if (!draftKind) return;
          setSubject("");
          setNote("");
          setKept(false);
          void community.clearDraft(draftKind);
        }}
      />
      <Button
        label="Send the request"
        disabled={!decision?.allowed}
        onPress={async () => {
          if (!member || !draftKind) return;
          const problem = subjectProblem(subject);
          if (problem) {
            setError(problem);
            return;
          }
          const message = await community.startConversation({
            targetId: member,
            contextType: "direct",
            contextId: member,
            contextLabel: subject.trim(),
            subject: subject.trim(),
            note,
          });
          if (message) setError(message);
          else {
            await community.clearDraft(draftKind);
            router.back();
          }
        }}
      />
    </Screen>
  );
}
