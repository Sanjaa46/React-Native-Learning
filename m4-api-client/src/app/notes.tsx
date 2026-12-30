import { getNotes } from "@/api/notes";
import { Note } from "@/types/note";
import { useEffect, useState } from "react";
import { ActivityIndicator, FlatList, Text, View } from "react-native";

export default function Notes() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    async function loadNotes() {
      try {
        const data = await getNotes();
        setNotes(data);
      } catch (e) {
        setErrorMessage("Could not load notes");
      } finally {
        setIsLoading(false);
      }
    }
    loadNotes();
  }, []);

  if (isLoading) {
    return <ActivityIndicator size="large" />;
  }

  if (errorMessage) {
    return <Text>{errorMessage}</Text>;
  }

  return (
    <View style={{ flex: 1 }}>
      <FlatList
        data={notes}
        keyExtractor={(note) => note.id.toString()}
        ListEmptyComponent={<Text>No notes</Text>}
        renderItem={({ item }) => (
          <View>
            <Text>{item.title}</Text>
          </View>
        )}
      />
    </View>
  );
}
