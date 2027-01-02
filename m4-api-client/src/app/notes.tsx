import { AppButton } from "@/components/app-button";
import { useNotes } from "@/hooks/use-notes";
import { Link, useRouter } from "expo-router";
import { ActivityIndicator, FlatList, Text, View } from "react-native";

export default function Notes() {
  const { notes, isLoading, errorMessage, refetch, isRefetching } = useNotes();
  const router = useRouter();

  if (isLoading) {
    return <ActivityIndicator size="large" />;
  }

  if (errorMessage && notes.length === 0) {
    return <Text>{errorMessage}</Text>;
  }

  return (
    <View style={{ flex: 1 }}>
      <View style={{ flexDirection: "row", gap: 10 }}>
        <AppButton
          title="Refresh"
          onPress={() => refetch()}
          style={{ flex: 1 }}
        />
        <AppButton
          title="Create Note"
          onPress={() => router.push("/notes/new")}
          style={{ flex: 1 }}
        />
      </View>
      {isRefetching ? <Text>Refreshing...</Text> : null}
      {errorMessage ? <Text>{errorMessage}</Text> : null}
      <FlatList
        data={notes}
        keyExtractor={(note) => note.id.toString()}
        ListEmptyComponent={<Text>No notes</Text>}
        onRefresh={refetch}
        refreshing={isRefetching}
        renderItem={({ item }) => (
          <View>
            <Link href={`/notes/${item.id}`}>{item.title}</Link>
          </View>
        )}
      />
    </View>
  );
}
