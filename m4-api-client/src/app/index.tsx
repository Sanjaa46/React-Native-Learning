import { AppButton } from "@/components/app-button";
import { useNotes } from "@/hooks/use-notes";
import { Link } from "expo-router";
import { useEffect, useState } from "react";
import { StyleSheet, Text, View } from "react-native";

export default function Index() {
  const [count, setCount] = useState(0);
  const { notes } = useNotes();
  useEffect(() => {
    console.log("start", count);
    return () => console.log("stop", count);
  }, [count]);
  return (
    <View style={styles.container}>
      <Text>{count}</Text>
      <AppButton title="+1" onPress={() => setCount((prev) => prev + 1)} />
      <Link href={"/timer"}>Timer</Link>
      <Link href={"/notes"}>Notes</Link>
      <Text>{notes.length} notes</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
