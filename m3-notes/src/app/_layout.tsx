import { Stack } from "expo-router";
import { StyleSheet } from "react-native";

export default function RootLayout() {
  return (
    <Stack screenOptions={{ headerStyle: styles.archiveHeader }}>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen
        name="notes/archive"
        options={{
          title: "Archive",
          headerTintColor: "white",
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
