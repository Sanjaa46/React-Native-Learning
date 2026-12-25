import { AppButton } from "@/components/app-button";
import { usePreventRemove, useRouter } from "expo-router";
import { useHeaderHeight } from "expo-router/react-navigation";
import { useState } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  StyleSheet,
  TextInput,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function NewNote() {
  const headerHeight = useHeaderHeight();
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
    <KeyboardAvoidingView
      behavior="padding"
      keyboardVerticalOffset={headerHeight}
      style={{ flex: 1, paddingBottom: insets.bottom + 10 }}
    >
      <View style={[styles.container]}>
        <TextInput
          value={title}
          onChangeText={(text) => setTitle(text)}
          placeholder="Shopping..."
          style={styles.inputTitle}
        />
        <View style={styles.buttonContainer}>
          <AppButton
            title="Cancel"
            onPress={() => router.back()}
            style={styles.button}
          />
        </View>
      </View>
    </KeyboardAvoidingView>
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
