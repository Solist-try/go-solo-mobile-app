import { router } from "expo-router";
import { Body, Card, Empty, Screen, TextLink, Title } from "@/components/ui";
import { useCommunity } from "@/state/community";

export default function ConversationsTab() {
  const { shell, user, content, nameOf } = useCommunity();
  if (!shell.capabilities.conversations) {
    return (
      <Screen>
        <Title>Conversations</Title>
        <Body>Private conversations stay closed until the shared house can open them. This app will not invent a separate inbox.</Body>
      </Screen>
    );
  }
  const mine = shell.world.conversations.filter(
    (item) => user && (item.requesterId === user.id || item.recipientId === user.id) && item.status !== "closed",
  );
  return (
    <Screen>
      <Title>Conversations</Title>
      <Body>Correspondence. A subject, a letter, and the choice to continue or close.</Body>
      {mine.length === 0 ? <Empty>{content.mobile!.emptyConversations}</Empty> : null}
      {mine.map((conversation) => {
        const other = conversation.requesterId === user?.id ? conversation.recipientId : conversation.requesterId;
        return (
          <Card key={conversation.id}>
            <Body>{conversation.contextLabel || "A conversation"}</Body>
            <Body>{nameOf(other)}</Body>
            <TextLink label="Open" onPress={() => router.push(`/conversations/${conversation.id}`)} />
          </Card>
        );
      })}
    </Screen>
  );
}
