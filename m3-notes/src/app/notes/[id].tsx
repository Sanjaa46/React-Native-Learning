import { AppButton } from "@/components/app-button";
import { useNotes } from "@/context/notes-context";
import { Stack, useLocalSearchParams, useRouter } from "expo-router";
import { Alert, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function Note() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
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

  function updateNoteHandler(id: string) {
    router.push(`/notes/edit/${id}`);
  }

  return (
    <View style={[styles.container, { paddingBottom: insets.bottom + 10 }]}>
      <Stack.Screen
        options={{
          title: note.title,
        }}
      />
      <Text style={styles.body}>{note.body}</Text>
      <View style={styles.buttonsContainer}>
        <AppButton
          title="Delete"
          onPress={() => deleteNoteHandler(note.id)}
          style={styles.button}
        />
        <AppButton
          title="Update"
          onPress={() => updateNoteHandler(note.id)}
          style={styles.button}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 10, gap: 10, flex: 1 },
  body: { fontSize: 16, flex: 1 },
  button: { flex: 1 },
  buttonsContainer: {
    flexDirection: "row",
    gap: 10,
  },
  notFound: { fontSize: 14, opacity: 0.6 },
});
