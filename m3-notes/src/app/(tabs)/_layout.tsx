import { Tabs } from "expo-router/js-tabs";
import { StyleSheet } from "react-native";

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerStyle: styles.header,
        headerTintColor: "white",
      }}
    >
      <Tabs.Screen name="index" options={{ title: "Notes" }} />
      <Tabs.Screen name="about" options={{ title: "About" }} />
      <Tabs.Screen name="notes/archive" options={{ title: "Archive" }} />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: "#084501",
  },
});
