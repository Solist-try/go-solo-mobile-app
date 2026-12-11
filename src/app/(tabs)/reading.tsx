import { Screen } from "@/components/ui";
import { ReadingLibrary } from "@/components/reading-library";

export default function ReadingDoor() {
  return (
    <Screen>
      <ReadingLibrary showSaved />
    </Screen>
  );
}
