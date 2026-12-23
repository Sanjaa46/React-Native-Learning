import {
  Pressable,
  StyleProp,
  StyleSheet,
  Text,
  ViewStyle,
} from "react-native";

type AppButtonProps = {
  title: string;
  onPress: () => void;
  style?: StyleProp<ViewStyle>;
};

export function AppButton({ title, onPress, style }: AppButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        pressed && styles.buttonPressed,
        style,
      ]}
    >
      <Text style={styles.buttonText}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    padding: 10,
    alignItems: "center",
    alignSelf: "center",
    backgroundColor: "rgb(7, 110, 170)",
    borderRadius: 5,
  },
  buttonPressed: {
    opacity: 0.6,
  },
  buttonText: {
    color: "white",
    fontSize: 15,
  },
});
