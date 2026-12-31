import { NoteForm } from "@/components/note-form";
import { useNote } from "@/hooks/use-note";
import { Stack, useLocalSearchParams } from "expo-router";
import { View } from "react-native";

export default function EditNote() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { note } = useNote(id);

  return (
    <View>
      <Stack.Screen options={{ title: note?.title }} />
      <NoteForm onSave={() => console.log("save")} />
    </View>
  );
}
