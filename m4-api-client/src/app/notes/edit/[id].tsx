import { NoteForm } from "@/components/note-form";
import { useNote } from "@/hooks/use-note";
import { Stack, useLocalSearchParams } from "expo-router";
import { ActivityIndicator, View } from "react-native";

export default function EditNote() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { note, isLoading } = useNote(id);

  if (isLoading) {
    return <ActivityIndicator size="large" />;
  }

  return (
    <View>
      <Stack.Screen options={{ title: note?.title }} />
      <NoteForm
        onSave={() => console.log("save")}
        initialTitle={note?.title}
        initialBody={note?.body}
      />
    </View>
  );
}
