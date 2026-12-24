import { Link } from "expo-router";
import { StyleSheet, View } from "react-native";

export default function Index() {
  return (
    <View style={styles.container}>
      <Link href="/about">About</Link>
      <Link href="/notes/archive">Archive</Link>
      <Link href="/notes/1">Note 1</Link>
      <Link href="/notes/2">Note 1</Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 20,
  },
});
