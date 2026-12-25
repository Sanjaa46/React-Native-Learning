import { AppButton } from "@/components/app-button";
import { useRouter } from "expo-router";
import { Text, View } from "react-native";

export default function NewNote() {
  const router = useRouter();
  return (
    <View>
      <Text>Write new note</Text>
      <AppButton title="Cancel" onPress={() => router.back()} />
    </View>
  );
}
