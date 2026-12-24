import { Note, notesData } from "@/constants/notes";
import { Link } from "expo-router";
import { useState } from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";

export default function Index() {
  const [notes, setNotes] = useState<Note[]>(notesData);
  return (
    <View style={styles.container}>
      <Link href="/notes/archive">Archive</Link>
      <FlatList
        keyboardShouldPersistTaps="handled"
        ListEmptyComponent={<Text>Nothing</Text>}
        data={notes}
        keyExtractor={(note) => note.id.toString()}
        renderItem={({ item }) => (
          <View>
            <Link href={`/notes/${item.id}`}>
              {item.title}: {item.body}
            </Link>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 20,
  },
});
