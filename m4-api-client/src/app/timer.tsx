import { useEffect, useState } from "react";
import { Text, View } from "react-native";

export default function Timer() {
  const [seconds, setSeconds] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setSeconds((prev) => prev + 1), 1000);
    return () => {
      clearInterval(id);
    };
  }, []);
  return (
    <View>
      <Text>{seconds}</Text>
    </View>
  );
}
