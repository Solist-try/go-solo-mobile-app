import { Redirect, Tabs } from "expo-router";
import { colors, fonts, Loading } from "@/components/ui";
import { useCommunity } from "@/state/community";

export default function TabsLayout() {
  const { ready, user } = useCommunity();
  if (!ready) return <Loading />;
  if (!user) return <Redirect href="/" />;
  if (!user.emailVerified) return <Redirect href="/verify-email" />;
  if (!user.onboardingComplete) return <Redirect href="/onboarding" />;

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.ink,
        tabBarInactiveTintColor: colors.inkSoft,
        tabBarStyle: { backgroundColor: colors.background, borderTopColor: colors.border, minHeight: 64 },
        tabBarIcon: () => null,
        tabBarLabelStyle: { fontFamily: fonts.medium, fontSize: 11 },
      }}
    >
      <Tabs.Screen name="reading" options={{ title: "Reading" }} />
      <Tabs.Screen name="home" options={{ title: "Home" }} />
      <Tabs.Screen name="campfire" options={{ title: "Campfire" }} />
      <Tabs.Screen name="waypoints" options={{ title: "Waypoints" }} />
      <Tabs.Screen name="conversations" options={{ title: "Conversations" }} />
      <Tabs.Screen name="garden" options={{ title: "Garden" }} />
      <Tabs.Screen name="out-there" options={{ href: null }} />
    </Tabs>
  );
}
