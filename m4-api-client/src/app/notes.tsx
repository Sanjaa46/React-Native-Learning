import { getNotes } from "@/api/notes";
import { Note } from "@/types/note";
import { useEffect, useState } from "react";
import { ActivityIndicator, FlatList, Text, View } from "react-native";

export default function Posts() {
  const [posts, setPosts] = useState<Note[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    async function loadPosts() {
      try {
        const data = await getNotes();
        setPosts(data);
      } catch (e) {
        setErrorMessage("Could not load posts");
      } finally {
        setIsLoading(false);
      }
    }
    loadPosts();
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
        data={posts}
        keyExtractor={(post) => post.id.toString()}
        ListEmptyComponent={<Text>No posts</Text>}
        renderItem={({ item }) => (
          <View>
            <Text>{item.title}</Text>
          </View>
        )}
      />
    </View>
  );
}
