import { secondaryColor } from "@/constants/colors";
import { notesData } from "@/constants/notes";
import { Link } from "expo-router";
import { FlatList, StyleSheet, Text, View } from "react-native";

export default function Index() {
  return (
    <View style={styles.container}>
      <Link href="/notes/archive" style={styles.archive}>
        Archive
      </Link>
      <FlatList
        ListEmptyComponent={<Text>Nothing</Text>}
        data={notesData}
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
});
