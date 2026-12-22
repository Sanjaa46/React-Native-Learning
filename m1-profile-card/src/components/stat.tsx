import { StyleSheet, Text, View } from "react-native";

type StatProps = { stat: string; label: string; itemFlex?: number };

export function Stat({ stat, label, itemFlex = 1 }: StatProps) {
  return (
    <View style={[styles.stat, { flex: itemFlex }]}>
      <Text style={styles.bold}>{stat}</Text>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  stat: { flex: 1, alignItems: "center" },
  label: { color: "#666" },
  bold: { fontWeight: "bold" },
});
