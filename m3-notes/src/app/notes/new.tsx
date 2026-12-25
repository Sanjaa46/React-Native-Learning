import { AppButton } from "@/components/app-button";
import { useNotes } from "@/context/notes-context";
import { usePreventRemove, useRouter } from "expo-router";
import { useState } from "react";
import { Alert, StyleSheet, TextInput, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function NewNote() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { addNote } = useNotes();
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  usePreventRemove(title !== "" || body !== "", ({ repeat }) => {
    Alert.alert(
      "Quit?",
      "Are you sure? Content will be lost.",
      [
        { text: "Keep editing", style: "cancel" },
        {
          text: "Discard",
          style: "destructive",
          onPress: repeat,
        },
      ],
      { cancelable: true },
    );
  });

  function saveNote() {
    if (!title.trim() || !body.trim()) {
      Alert.alert("Missing filed(s)", "Both field must be filled.", [], {
        cancelable: true,
      });
      return;
    }
    addNote(title, body);
    setTitle("");
    setBody("");
    router.back();
  }

  return (
    <View style={[styles.container, { paddingBottom: insets.bottom + 10 }]}>
      <View style={styles.inputContainer}>
        <TextInput
          value={title}
          onChangeText={(text) => setTitle(text)}
          placeholder="Title"
          style={styles.input}
        />
        <TextInput
          value={body}
          onChangeText={(text) => setBody(text)}
          placeholder="Description"
          multiline
          style={styles.input}
        />
      </View>
      <View style={styles.buttonContainer}>
        <AppButton title="save" onPress={saveNote} style={styles.button} />
        <AppButton
          title="Cancel"
          onPress={() => router.back()}
          style={styles.button}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 10, flex: 1, justifyContent: "space-between" },
  inputContainer: { gap: 20 },
  input: {
    borderWidth: 1,
    borderColor: "rgba(1, 1, 1, 0.3)",
    padding: 10,
    borderRadius: 10,
  },
  buttonContainer: { flexDirection: "row", gap: 5, padding: 10 },
  button: { flex: 1 },
});
