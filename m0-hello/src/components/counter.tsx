import { View, Text, Button } from "react-native";
import { useState } from "react";

export function Counter() {
  const [name, setName] = useState<string | null>(null);
  const [count, setCount] = useState(0);
  function increase() {
    setCount((c) => c + 1);
  }
  return (
    <View>
      <View>
        <Text>Count: {count}</Text>
        <Button title="+1" onPress={increase} />
        <Button title="Reset" onPress={() => setCount(0)} />
      </View>
      <View>
        <Text>Name: {name ?? "No name yet"}</Text>
        <Button title="Set name" onPress={() => setName("Sanjaa")} />
      </View>
    </View>
  );
}
