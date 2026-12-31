import { AppButton } from "@/components/app-button";
import { useNote } from "@/hooks/use-note";
import { Stack, useLocalSearchParams, useRouter } from "expo-router";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";

export default function Note() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { note, errorMessage, isLoading, refetch, isRefetching } = useNote(id);
  const router = useRouter();

  if (isLoading) {
    return <ActivityIndicator size="large" />;
  }

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: note?.title }} />
      {errorMessage ? <Text style={styles.error}>{errorMessage}</Text> : null}
      {isRefetching ? <Text>Refreshing...</Text> : null}
      <Text style={styles.body}>{note?.body}</Text>
      <View>
        <AppButton title="Refresh" onPress={() => refetch()} />
        <AppButton
          title="Edit"
          onPress={() => router.push(`/notes/edit/${id}`)}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
  },
  body: {
    fontSize: 20,
  },
  error: {
    opacity: 0.6,
  },
});
