import { useEffect } from "react";
import { Text, View } from "react-native";

export default function Timer() {
  useEffect(() => {
    const id = setInterval(() => console.log("tick"), 1000);
    return () => {
      console.log("stop");
      clearInterval(id);
    };
  }, []);
  return (
    <View>
      <Text>This is timer screen</Text>
    </View>
  );
}
