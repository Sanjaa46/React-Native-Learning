import { AppButton } from "@/components/app-button";
import { useDeleteNote } from "@/hooks/use-delete-note";
import { useNote } from "@/hooks/use-note";
import { Stack, useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";

export default function Note() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { note, errorMessage, isLoading, refetch, isRefetching } = useNote(id);
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const router = useRouter();
  const { mutate, isPending, error } = useDeleteNote(id);

  const failedMessage = error?.message || errorMessage;

  if (isLoading) {
    return <ActivityIndicator size="large" />;
  }

  function handleDelete() {
    mutate(id, { onSuccess: () => router.back() });
  }

  useEffect(() => {
    if (failedMessage) {
      setIsPopupOpen(false);
    }
  }, [failedMessage]);

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: note?.title }} />
      {failedMessage ? <Text style={styles.error}>{failedMessage}</Text> : null}
      {isRefetching ? <Text>Refreshing...</Text> : null}
      <Text style={styles.body}>{note?.body}</Text>
      <View style={styles.buttons}>
        <AppButton
          title="Refresh"
          style={styles.refreshButton}
          onPress={() => refetch()}
        />
        <AppButton
          title="Edit"
          style={styles.editButton}
          onPress={() => router.push(`/notes/edit/${id}`)}
        />
        <AppButton
          title="Delete"
          onPress={() => setIsPopupOpen(true)}
          style={styles.deleteButton}
        />
      </View>

      {/* Popup */}
      <View
        style={[
          styles.popup,
          isPopupOpen ? { display: "flex" } : { display: "none" },
        ]}
      >
        <View style={styles.popupContainer}>
          <Text style={styles.popupText}>
            Are you sure you want to delete this item?
          </Text>
          <View style={styles.buttons}>
            <AppButton
              title="No"
              style={styles.refreshButton}
              onPress={() => setIsPopupOpen(false)}
            />
            <AppButton
              title={isPending ? "Deleting..." : "Yes"}
              disabled={isPending}
              style={styles.deleteButton}
              onPress={handleDelete}
            />
          </View>
        </View>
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
  buttons: {
    justifyContent: "space-between",
    flexDirection: "row",
    gap: 10,
  },
  refreshButton: { flex: 1 },
  editButton: { flex: 1 },
  deleteButton: {
    backgroundColor: "red",
    flex: 1,
  },

  popup: {
    ...StyleSheet.absoluteFill,
    backgroundColor: "rgba(122, 122, 122, 0.5)",
    alignItems: "center",
    justifyContent: "center",
  },
  popupContainer: {
    height: 150,
    width: 250,
    backgroundColor: "white",
    padding: 10,
    borderWidth: 1,
    borderRadius: 20,
  },
  popupText: {
    flex: 1,
  },
});
