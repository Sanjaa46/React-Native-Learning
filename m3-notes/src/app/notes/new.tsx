import { AppButton } from "@/components/app-button";
import { usePreventRemove, useRouter } from "expo-router";
import { useState } from "react";
import { Alert, StyleSheet, TextInput, View } from "react-native";

export default function NewNote() {
  const router = useRouter();
  const [title, setTitle] = useState("");

  function discard() {
    setTitle("");
    router.back();
  }

  usePreventRemove(title !== "", () => {
    Alert.alert(
      "Quit?",
      "Are you sure? Content will be lost.",
      [
        { text: "Keep editing", style: "cancel" },
        {
          text: "Discard",
          style: "destructive",
          onPress: discard,
        },
      ],
      { cancelable: true },
    );
  });

  return (
    <View style={styles.container}>
      <TextInput
        value={title}
        onChangeText={(text) => setTitle(text)}
        placeholder="Shopping..."
        style={styles.inputTitle}
      />
      <View style={styles.buttonContainer}>
        <AppButton
          title="Save"
          onPress={() => router.back()}
          style={styles.button}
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
  container: { padding: 10 },
  inputTitle: {
    borderWidth: 1,
    borderColor: "rgba(1, 1, 1, 0.3)",
    padding: 10,
    borderRadius: 10,
  },
  buttonContainer: { flexDirection: "row", gap: 5, padding: 10 },
  button: { flex: 1 },
});
