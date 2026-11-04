import { Screen, TopBar } from "@/components/ui";
import { ReadingLibrary } from "@/components/reading-library";

export default function ReadingRoom() {
  return (
    <Screen>
      <TopBar back title="Reading Room" />
      <ReadingLibrary />
    </Screen>
  );
}
