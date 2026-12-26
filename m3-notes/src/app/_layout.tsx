import { primaryColor, tintColor } from "@/constants/colors";
import { NoteProvider } from "@/context/notes-context";
import { Stack } from "expo-router";
import { StyleSheet } from "react-native";

export default function RootLayout() {
  return (
    <NoteProvider>
      <Stack
        screenOptions={{
          headerStyle: styles.header,
          headerTintColor: tintColor,
        }}
      >
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen
          name="notes/archive"
          options={{
            title: "Archive",
          }}
        />
        <Stack.Screen
          name="notes/new"
          options={{ title: "New Note", presentation: "modal" }}
        />
        <Stack.Screen
          name="notes/edit/[id]"
          options={{
            title: "Edit Note",
            presentation: "modal",
          }}
        />
      </Stack>
    </NoteProvider>
  );
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: primaryColor,
  },
});
