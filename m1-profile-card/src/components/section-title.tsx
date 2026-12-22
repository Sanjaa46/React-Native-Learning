import { StyleProp, StyleSheet, Text, TextStyle } from "react-native";

type SectionTitleProps = { title: string; style?: StyleProp<TextStyle> };

export function SectionTitle({ title, style }: SectionTitleProps) {
  return <Text style={[styles.title, style]}>{title}</Text>;
}

const styles = StyleSheet.create({
  title: {
    fontSize: 16,
    fontWeight: "bold",
    marginVertical: 10,
  },
});
