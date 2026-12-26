import { AppButton } from "@/components/app-button";
import { usePreventRemove, useRouter } from "expo-router";
import { useState } from "react";
import { Alert, StyleSheet, TextInput, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

type NoteFormProps = {
  onSave: (title: string, body: string) => void;
  initialTitle?: string;
  initialBody?: string;
};

export function NoteForm({
  onSave,
  initialTitle = "",
  initialBody = "",
}: NoteFormProps) {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [title, setTitle] = useState(initialTitle);
  const [body, setBody] = useState(initialBody);
  const [saved, setSaved] = useState(false);
  const hasChanges = title !== initialTitle || body !== initialBody;

  usePreventRemove(hasChanges && !saved, ({ repeat }) => {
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

  function handleSave() {
    if (!title.trim() || !body.trim()) {
      Alert.alert("Missing field(s)", "Both fields must be filled.");
      return;
    }
    setSaved(true);
    onSave(title, body);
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
        <AppButton title="Save" onPress={handleSave} style={styles.button} />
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
