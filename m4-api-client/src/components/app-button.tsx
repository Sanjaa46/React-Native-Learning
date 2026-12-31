import { secondaryColor } from "@/constants/colors";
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
  disabled?: boolean;
};

export function AppButton({
  title,
  onPress,
  style,
  disabled = false,
}: AppButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        pressed && styles.buttonPressed,
        disabled && styles.buttonPressed,
        style,
      ]}
      disabled={disabled}
      android_ripple={{ color: "rgba(255, 255, 255, 0.3)" }}
    >
      <Text style={styles.buttonText}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    paddingHorizontal: 15,
    minHeight: 48,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: secondaryColor,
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
