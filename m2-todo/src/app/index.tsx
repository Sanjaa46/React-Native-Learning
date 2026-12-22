import { useState } from "react";
import { Button, StyleSheet, Text, View } from "react-native";

export default function Index() {
  const [count, setCount] = useState(0);
  let taps = 0;
  function increaseTaps() {
    taps = taps + 1;
    console.log(taps);
  }
  function increaseCounts() {
    setCount((c) => c + 1);
    setCount((c) => c + 1);
    setCount((c) => c + 1);
  }
  function increaseSetCounts() {
    setCount(count + 1);
    setCount(count + 1);
    setCount(count + 1);
  }
  return (
    <View style={styles.container}>
      <View>
        <Text>Taps</Text>
        <Text>{taps}</Text>
        <Button onPress={increaseTaps} title="+1" />
      </View>
      <View>
        <Text>Counts</Text>
        <Text>{count}</Text>
        <Button onPress={increaseCounts} title="+1" />
      </View>
      <View>
        <Text>Set Counts</Text>
        <Text>{count}</Text>
        <Button onPress={increaseSetCounts} title="+1" />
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
