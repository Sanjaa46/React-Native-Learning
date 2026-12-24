import { Tabs } from "expo-router/js-tabs";
import { StyleSheet } from "react-native";

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerStyle: styles.header,
        headerTintColor: "white",
        headerShown: false,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{ title: "Notes", headerShown: true }}
      />
      <Tabs.Screen
        name="about"
        options={{ title: "About", headerShown: true }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: "#084501",
  },
});
