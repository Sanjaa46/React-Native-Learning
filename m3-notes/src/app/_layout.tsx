import { Stack } from "expo-router";
import { StyleSheet } from "react-native";

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="(tabs)" />
      <Stack.Screen
        name="notes/archive"
        options={{
          title: "Archive",
          headerShown: true,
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
