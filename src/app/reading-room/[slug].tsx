import AsyncStorage from "@react-native-async-storage/async-storage";
import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { Share } from "react-native";
import { Body, Button, Card, ErrorNote, Field, Muted, Screen, Subtitle, Title, TopBar } from "@/components/ui";
import { readSavedSlugs, savedReadingKey } from "@/components/reading-library";
import { useCommunity } from "@/state/community";

function noteKey(userId: string, slug: string) {
  return `gosolo.reading-note.${userId}.${slug}`;
}

export default function ReadingDetail() {
  const { slug } = useLocalSearchParams<{ slug: string }>();
  const { readings, user, readingNote, saveReadingNote } = useCommunity();
  const reading = readings.find((item) => item.slug === slug);
  const site = (process.env.EXPO_PUBLIC_SITE_URL || process.env.EXPO_PUBLIC_API_URL || "").replace(/\/$/, "");
  const [note, setNote] = useState("");
  const [savedNote, setSavedNote] = useState("");
  const [kept, setKept] = useState<"account" | "phone" | "">("");
  const [savedArticle, setSavedArticle] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!user || !reading) return;
    let cancel = false;
    const slug = reading.slug;
    const localKey = noteKey(user.id, slug);
    void (async () => {
      const local = (await AsyncStorage.getItem(localKey)) ?? "";
      const result = await readingNote(slug);
      if (cancel) return;
      if ("body" in result && result.body) {
        setSavedNote(result.body);
        setKept("account");
        await AsyncStorage.setItem(localKey, result.body);
        return;
      }
      if (local) {
        setSavedNote(local);
        setKept("phone");
      }
    })();
    return () => {
      cancel = true;
    };
  }, [user, reading, readingNote]);

  useEffect(() => {
    if (!user || !reading) return;
    void readSavedSlugs(user.id).then((slugs) => setSavedArticle(slugs.includes(reading.slug)));
  }, [user, reading]);

  if (!reading) {
    return (
      <Screen>
        <TopBar back />
        <Title>This reading is not here.</Title>
      </Screen>
    );
  }

  const article = reading;
  const waypoint = article.waypoints?.[0];

  async function saveNote(fromPhone = "") {
    if (!user) {
      router.push("/sign-in");
      return;
    }
    const text = (fromPhone || note).trim();
    if (!text) {
      setError("Write a few words, or leave it for later.");
      return;
    }
    const result = await saveReadingNote(article.slug, text);
    await AsyncStorage.setItem(noteKey(user.id, article.slug), text);
    setSavedNote(text);
    setNote("");
    if ("error" in result) {
      setKept("phone");
      setError(result.code === "offline" ? "The house did not answer. This copy is on the phone." : result.error);
      return;
    }
    setKept("account");
    setError("");
  }

  return (
    <Screen>
      <TopBar back title="Reading Room" />
      <Title>{article.title}</Title>
      <Body>{article.standfirst}</Body>
      {article.paragraphs.map((paragraph) => (
        <Body key={paragraph}>{paragraph}</Body>
      ))}
      <Button
        label="Share"
        tone="quiet"
        onPress={() =>
          void Share.share({
            message: site ? `${site}/reading/${article.slug}` : `gosolo://reading-room/${article.slug}`,
          })
        }
      />

      <Card tone="mist">
        <Subtitle>What did this bring up for you?</Subtitle>
        {savedNote ? (
          <>
            <Muted>{kept === "account" ? "Saved with your account. Only you can read it." : "Saved on this phone until the house can keep it."}</Muted>
            <Body>{savedNote}</Body>
            {kept === "phone" ? (
              <Button
                label="Keep it with your account"
                tone="quiet"
                onPress={() => {
                  void saveNote(savedNote);
                }}
              />
            ) : null}
          </>
        ) : (
          <>
            <Field label="A private note" value={note} onChangeText={setNote} multiline />
            <Muted>Kept on this phone. If the house can store it, it is kept with your account. It is not posted.</Muted>
            <Button label="Save a note" tone="quiet" onPress={() => void saveNote()} />
          </>
        )}
        <Button
          label={savedArticle ? "Saved on this phone" : "Save this article"}
          tone="quiet"
          onPress={() => {
            if (!user) {
              router.push("/sign-in");
              return;
            }
            void (async () => {
              const slugs = await readSavedSlugs(user.id);
              const next = savedArticle ? slugs.filter((item) => item !== article.slug) : [...slugs, article.slug];
              await AsyncStorage.setItem(savedReadingKey(user.id), JSON.stringify(next));
              setSavedArticle(!savedArticle);
            })();
          }}
        />
        <Button label="Visit Campfire" onPress={() => router.push(user ? `/campfire/new?reading=${article.slug}` : "/sign-in")} />
        {waypoint ? (
          <Button label="See Waypoint Discussions" tone="quiet" onPress={() => router.push(`/waypoints/${waypoint.slug}`)} />
        ) : null}
        <Button label="Plant a Seed" tone="quiet" onPress={() => router.push(user ? "/seeds" : "/sign-in")} />
        <ErrorNote>{error}</ErrorNote>
      </Card>
    </Screen>
  );
}
