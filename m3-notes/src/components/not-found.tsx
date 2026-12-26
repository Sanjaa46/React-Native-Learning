import { Stack } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

export function NotFound() {
  return (
    <View>
      <Stack.Screen
        options={{
          title: "Not found",
        }}
      />
      <Text style={styles.notFound}>Note not found</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  notFound: { fontSize: 14, opacity: 0.6 },
});
