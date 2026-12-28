import { AppButton } from "@/components/app-button";
import { useEffect, useState } from "react";
import { Text, View } from "react-native";

export default function Timer() {
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(true);
  useEffect(() => {
    if (!isRunning) {
      return;
    }
    const id = setInterval(() => setSeconds((prev) => prev + 1), 1000);
    return () => {
      clearInterval(id);
    };
  }, [isRunning]);
  return (
    <View>
      <Text>{seconds}</Text>
      <AppButton
        title={isRunning ? "Pause" : "Continue"}
        onPress={() => setIsRunning(!isRunning)}
      />
    </View>
  );
}
