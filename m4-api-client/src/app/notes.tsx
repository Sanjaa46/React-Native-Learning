import { AppButton } from "@/components/app-button";
import { useNotes } from "@/hooks/use-notes";
import { ActivityIndicator, FlatList, Text, View } from "react-native";

export default function Notes() {
  const { notes, isLoading, errorMessage, refetch, isRefetching } = useNotes();

  if (isLoading) {
    return <ActivityIndicator size="large" />;
  }

  if (errorMessage) {
    return <Text>{errorMessage}</Text>;
  }

  return (
    <View style={{ flex: 1 }}>
      <AppButton title="Refresh" onPress={() => refetch()} />
      {isRefetching ? <Text>Refreshing...</Text> : null}
      <FlatList
        data={notes}
        keyExtractor={(note) => note.id.toString()}
        ListEmptyComponent={<Text>No notes</Text>}
        onRefresh={refetch}
        refreshing={isRefetching}
        renderItem={({ item }) => (
          <View>
            <Text>{item.title}</Text>
          </View>
        )}
      />
    </View>
  );
}
