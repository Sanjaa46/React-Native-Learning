import { Image } from "expo-image";
import { ImageStyle, StyleProp, StyleSheet } from "react-native";

type AvatarProps = {
  uri: string;
  size?: number;
  style?: StyleProp<ImageStyle>;
};

export function Avatar({ uri, size = 100, style }: AvatarProps) {
  return (
    <Image
      source={uri}
      style={[
        styles.avatar,
        { height: size, width: size, borderRadius: size / 2 },
        style,
      ]}
      key={uri}
      contentFit="cover"
    />
  );
}

const styles = StyleSheet.create({
  avatar: {
    borderWidth: 1,
    borderColor: "black",
  },
});
