import { primaryColor } from "@/constants/colors";
import { Stack } from "expo-router";
import { StyleSheet } from "react-native";

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: styles.header,
        headerTintColor: "white",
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
        name="notes/[id]"
        options={{
          title: "Note detail",
        }}
      />
      <Stack.Screen
        name="notes/new"
        options={{ title: "New Note", presentation: "modal" }}
      />
    </Stack>
  );
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: primaryColor,
  },
});
