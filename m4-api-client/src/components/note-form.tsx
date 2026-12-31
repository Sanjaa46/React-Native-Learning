import { AppButton } from "@/components/app-button";
import { useRouter } from "expo-router";
import { useState } from "react";
import { StyleSheet, Text, TextInput, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

type NoteFormProps = {
  onSave: (title: string, body: string) => void;
  initialTitle?: string;
  initialBody?: string;
  isSaving?: boolean;
  errorMessage?: string;
};

export function NoteForm({
  onSave,
  initialTitle = "",
  initialBody = "",
  isSaving = false,
  errorMessage = "",
}: NoteFormProps) {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [title, setTitle] = useState(initialTitle);
  const [body, setBody] = useState(initialBody);
  const [error, setError] = useState("");

  const message = error || errorMessage;

  function handleSave() {
    setError("");
    if (!title.trim() || !body.trim()) {
      setError("Missing required fields");
      return;
    }
    onSave(title.trim(), body.trim());
  }

  return (
    <View style={[styles.container, { paddingBottom: insets.bottom + 10 }]}>
      {message ? <Text style={styles.error}>{message}</Text> : null}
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
        <AppButton
          title={isSaving ? "Saving..." : "Save"}
          onPress={handleSave}
          style={styles.button}
          disabled={isSaving}
        />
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
  error: {
    opacity: 0.6,
    alignSelf: "center",
    height: 30,
    backgroundColor: "gray",
  },
});
