import { AppButton } from "@/components/app-button";
import { secondaryColor, tintColor } from "@/constants/colors";
import { useNotes } from "@/context/notes-context";
import { Link, useRouter } from "expo-router";
import Tabs from "expo-router/js-tabs";
import { Alert, FlatList, StyleSheet, Text, View } from "react-native";

export default function Index() {
  const router = useRouter();
  const { notes } = useNotes();
  function pickRandomNote(): string {
    const note = notes[Math.floor(Math.random() * notes.length)];
    return note.id;
  }
  function randomNote() {
    if (notes.length === 0) {
      Alert.alert("No notes available");
      return;
    }
    const noteId = pickRandomNote();
    router.push(`/notes/${noteId}`);
  }
  return (
    <View style={styles.container}>
      <Tabs.Screen
        options={{
          headerRight: () => (
            <Link href="/notes/new" style={styles.newButton}>
              New
            </Link>
          ),
        }}
      />
      <Link href="/notes/archive" style={styles.archive}>
        Archive
      </Link>
      <FlatList
        ListEmptyComponent={<Text>Nothing</Text>}
        data={notes}
        contentContainerStyle={styles.list}
        keyExtractor={(note) => note.id.toString()}
        style={{ flex: 1 }}
        renderItem={({ item }) => (
          <View>
            <Link href={`/notes/${item.id}`} style={styles.item}>
              {item.title}
            </Link>
          </View>
        )}
      />
      <AppButton
        title="Pick Random"
        onPress={randomNote}
        style={{ alignSelf: "center" }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 10,
    flex: 1,
    gap: 20,
  },
  archive: {
    borderRadius: 10,
    boxShadow: "0 2px 8px rgba(0,0,0,0.75)",
    alignSelf: "center",
    padding: 5,
    color: "white",
    backgroundColor: secondaryColor,
  },
  list: { gap: 10, margin: 10 },
  item: {
    borderRadius: 10,
    padding: 10,
    boxShadow: "0 2px 8px rgba(0,0,0,0.75)",
  },
  newButton: { color: tintColor, padding: 12 },
});
