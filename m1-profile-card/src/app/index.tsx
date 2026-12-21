import { Image } from "expo-image";
import { Text, View } from "react-native";

export default function Index() {
  return (
    <View>
      <Image
        source={`https://api.dicebear.com/9.x/avataaars/svg?seed=alice`}
        style={{ height: 100, width: 100 }}
        contentFit="cover"
      />
      <Text>Sanjaa</Text>
      <Text>
        I build <Text style={{ fontWeight: "bold" }}>APIs</Text> with FastAPI
      </Text>
    </View>
  );
}
