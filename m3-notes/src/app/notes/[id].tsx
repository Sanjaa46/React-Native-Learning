import { AppButton } from "@/components/app-button";
import { useNotes } from "@/context/notes-context";
import { Stack, useLocalSearchParams, useRouter } from "expo-router";
import { Alert, StyleSheet, Text, View } from "react-native";

export default function Note() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { notes, deleteNote } = useNotes();
  const note = notes.find((t) => t.id === id);
  if (!note) {
    return (
      <View>
        <Stack.Screen
          options={{
            title: "Not found",
          }}
        />
        <Text style={styles.notFound}>Note not found</Text>
      </View>
    );
  }

  function deleteNoteHandler(id: string) {
    Alert.alert(
      "Delete?",
      "Are you sure? This action cannot be undone.",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: () => {
            deleteNote(id);
            router.back();
          },
        },
      ],
      { cancelable: true },
    );
  }

  return (
    <View style={styles.container}>
      <Stack.Screen
        options={{
          title: note.title,
        }}
      />
      <Text style={styles.body}>{note.body}</Text>
      <AppButton title="Delete" onPress={() => deleteNoteHandler(note.id)} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 10, gap: 10 },
  body: { fontSize: 16 },
  notFound: { fontSize: 14, opacity: 0.6 },
});
