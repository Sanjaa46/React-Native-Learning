import { NoteForm } from "@/components/note-form";
import { useNote } from "@/hooks/use-note";
import { useUpdateNote } from "@/hooks/use-update-note";
import { Stack, useLocalSearchParams, useRouter } from "expo-router";
import { ActivityIndicator, Text, View } from "react-native";

export default function EditNote() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { note, isLoading, errorMessage } = useNote(id);
  const router = useRouter();
  const { mutate, isPending, error } = useUpdateNote(id);

  if (isLoading) {
    return <ActivityIndicator size="large" />;
  }

  if (errorMessage) {
    return <Text>{errorMessage}</Text>;
  }

  function handleSave(title: string, body: string) {
    mutate({ id, title, body }, { onSuccess: () => router.back() });
  }

  return (
    <View>
      <Stack.Screen options={{ title: note?.title }} />
      <NoteForm
        onSave={handleSave}
        isSaving={isPending}
        initialTitle={note?.title}
        initialBody={note?.body}
        errorMessage={error?.message}
      />
    </View>
  );
}
