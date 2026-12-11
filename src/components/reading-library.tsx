import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import { Body, Card, Muted, TextLink, Title } from "@/components/ui";
import { READING_CATEGORIES } from "@/domain/fallback-readings";
import { useCommunity } from "@/state/community";

export function savedReadingKey(userId: string) {
  return `gosolo.saved-reading.${userId}`;
}

export async function readSavedSlugs(userId: string): Promise<string[]> {
  const raw = await AsyncStorage.getItem(savedReadingKey(userId));
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw) as unknown;
    return Array.isArray(parsed) ? parsed.filter((item) => typeof item === "string") : [];
  } catch {
    return [];
  }
}

export function ReadingLibrary({ showSaved }: { showSaved?: boolean }) {
  const { readings, content, user } = useCommunity();
  const [saved, setSaved] = useState<string[]>([]);
  useEffect(() => {
    if (!showSaved || !user) return;
    void readSavedSlugs(user.id).then(setSaved);
  }, [showSaved, user]);
  const savedArticles = readings.filter((item) => saved.includes(item.slug));

  return (
    <>
      <Title>Reading Room</Title>
      <Body>A practical library. Categories first. Not a news feed.</Body>
      {savedArticles.length ? (
        <Card tone="gold">
          <Muted>Saved on this phone</Muted>
          {savedArticles.map((reading) => (
            <TextLink key={reading.slug} label={reading.title} onPress={() => router.push(`/reading-room/${reading.slug}`)} />
          ))}
        </Card>
      ) : null}
      {READING_CATEGORIES.map((category) => (
        <Card key={category.id}>
          <Title>{category.title}</Title>
          <Body>{category.line}</Body>
          {readings
            .filter((item) => item.category === category.id)
            .map((reading) => (
              <TextLink key={reading.slug} label={reading.title} onPress={() => router.push(`/reading-room/${reading.slug}`)} />
            ))}
        </Card>
      ))}
      <Body>{content.philosophyClose}</Body>
    </>
  );
}
