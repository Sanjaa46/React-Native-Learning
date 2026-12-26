import { NoteForm } from "@/components/note-form";
import { useNotes } from "@/context/notes-context";
import { useRouter } from "expo-router";
import { Alert, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function NewNote() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { addNote } = useNotes();

  function saveNote(title: string, body: string) {
    if (!title.trim() || !body.trim()) {
      Alert.alert("Missing field(s)", "Both fields must be filled.");
      return;
    }
    addNote(title, body);
    router.back();
  }

  return (
    <View style={{ flex: 1, paddingBottom: insets.bottom + 10 }}>
      <NoteForm onSave={saveNote} />
    </View>
  );
}
