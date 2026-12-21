import { View, Text, Button } from "react-native";
import { useState } from "react";

export function Counter() {
  const [name, setName] = useState<string | null>(null);
  const [count, setCount] = useState<number>(0);
  function increase() {
    setCount(count + 1);
  }
  return (
    <View>
      <Text>
        Count: {count}
        <Button title="+1" onPress={increase} />
        <Button title="Reset" onPress={() => setCount(0)} />
      </Text>
      <Text>
        Name: {name ? name : "No name yet"}
        <Button title="Set name" onPress={() => setName("Sanjaa")} />
      </Text>
    </View>
  );
}
