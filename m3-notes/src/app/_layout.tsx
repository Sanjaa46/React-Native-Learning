import { Stack } from "expo-router";
import { StyleSheet } from "react-native";

export default function RootLayout() {
  return (
    <Stack screenOptions={{ headerTintColor: "white" }}>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen
        name="notes/archive"
        options={{
          title: "Archive",
          headerStyle: styles.archiveHeader,
        }}
      />
    </Stack>
  );
}

const styles = StyleSheet.create({
  archiveHeader: {
    backgroundColor: "#084501",
  },
});
