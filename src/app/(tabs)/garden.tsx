import { router } from "expo-router";
import { useNoteRead } from "@/components/note-read";
import { Body, Card, Muted, Screen, TextLink, Title } from "@/components/ui";
import { GardenBody } from "@/components/garden-body";
import { peopleOnSimilarPaths } from "@/domain/policy";
import { useCommunity } from "@/state/community";

export default function MyGarden() {
  const { user, shell, nameOf } = useCommunity();
  useNoteRead("/garden");
  if (!user) return null;
  const nearby = peopleOnSimilarPaths(shell.world, user.id);
  return (
    <Screen>
      <Title>My Garden</Title>
      <Body>My life here. What you are tending, where you are sitting, and how people may reach you.</Body>
      <GardenBody
        profileId={user.id}
        afterWaypoint={<TextLink label="Conversations" onPress={() => router.push("/conversations")} />}
      />
      <Card>
        <Muted>People Walking Similar Paths</Muted>
        <Body>People already sharing a chair or a seed.</Body>
        {nearby.length === 0 ? <Muted>No one is on a shared path yet.</Muted> : null}
        {nearby.map((id) => (
          <TextLink key={id} label={nameOf(id)} onPress={() => router.push(`/garden/${id}`)} />
        ))}
      </Card>
      <Card>
        <Muted>Tend this garden</Muted>
        <TextLink label="Notes" onPress={() => router.push("/notifications")} />
        <TextLink label="Out There" onPress={() => router.push("/out-there")} />
        <TextLink label="Edit your garden" onPress={() => router.push("/tend")} />
        <TextLink label="Account" onPress={() => router.push("/account")} />
        <TextLink label="Communication" onPress={() => router.push("/settings")} />
      </Card>
    </Screen>
  );
}
