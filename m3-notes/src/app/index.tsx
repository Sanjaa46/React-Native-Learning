import { Link } from "expo-router";
import { useState } from "react";
import { Button, StyleSheet, Text, View } from "react-native";

export default function Index() {
  const [count, setCount] = useState(0);
  return (
    <View style={styles.container}>
      <Link href={"/about"}>About</Link>
      <View>
        <Text>{count}</Text>
        <Button title="+" onPress={() => setCount((c) => c + 1)} />
      </View>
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
