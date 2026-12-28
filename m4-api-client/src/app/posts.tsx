import { PostsList } from "@/constants/post";
import { useEffect, useState } from "react";
import { ActivityIndicator, FlatList, Text, View } from "react-native";

export default function Posts() {
  const [posts, setPosts] = useState<PostsList>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    async function loadPosts() {
      try {
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/posts",
        );
        if (!response.ok) {
          throw new Error("Failed to fetch posts");
        }
        const data: PostsList = await response.json();
        setPosts(data);
      } catch (e) {
        setErrorMessage("Could not load posts");
      } finally {
        setIsLoading(false);
      }
    }
    loadPosts();
  }, []);

  return (
    <View style={{ flex: 1 }}>
      {(() => {
        if (isLoading) {
          return <ActivityIndicator size="large" />;
        }

        if (errorMessage) {
          return <Text>{errorMessage}</Text>;
        }

        return (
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
        );
      })()}
    </View>
  );
}
