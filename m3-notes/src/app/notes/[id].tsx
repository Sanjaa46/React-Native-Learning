import { notesData } from "@/constants/notes";
import { Stack, useLocalSearchParams } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

export default function Note() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const note = notesData.find((t) => t.id === id);
  if (!note) {
    return (
      <View>
        <Stack.Screen
          options={{
            title: "Not found",
          }}
        />
        <Text style={styles.notFound}>Note not found</Text>;
      </View>
    );
  }
  return (
    <View style={styles.container}>
      <Stack.Screen
        options={{
          title: note.title,
        }}
      />
      <Text style={styles.body}>{note.body}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 10, gap: 10 },
  title: { fontSize: 25, fontWeight: "bold" },
  body: { fontSize: 16 },
  notFound: { fontSize: 14, opacity: 0.6 },
});
