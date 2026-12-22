import { StyleProp, StyleSheet, Text, View, ViewStyle } from "react-native";

type StatProps = { value: string; label: string; style?: StyleProp<ViewStyle> };

export function Stat({ value, label, style }: StatProps) {
  return (
    <View style={[styles.stat, style]}>
      <Text style={styles.bold}>{value}</Text>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  stat: { alignItems: "center" },
  label: { color: "#666" },
  bold: { fontWeight: "bold" },
});
