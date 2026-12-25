import { AppButton } from "@/components/app-button";
import { usePreventRemove, useRouter } from "expo-router";
import { useState } from "react";
import { Alert, StyleSheet, TextInput, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function NewNote() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [title, setTitle] = useState("");

  usePreventRemove(title !== "", ({ repeat }) => {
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

  return (
    <View style={[styles.container, { paddingBottom: insets.bottom + 10 }]}>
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
  container: { padding: 10, flex: 1, justifyContent: "space-between" },
  inputTitle: {
    borderWidth: 1,
    borderColor: "rgba(1, 1, 1, 0.3)",
    padding: 10,
    borderRadius: 10,
  },
  buttonContainer: { flexDirection: "row", gap: 5, padding: 10 },
  button: { flex: 1 },
});
