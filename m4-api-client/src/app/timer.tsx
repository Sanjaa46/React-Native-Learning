import { useEffect } from "react";
import { Text, View } from "react-native";

export default function Timer() {
  useEffect(() => {
    setInterval(() => console.log("tick"), 1000);
  }, []);
  return (
    <View>
      <Text>This is timer screen</Text>
    </View>
  );
}
