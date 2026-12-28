import { PostsList } from "@/constants/post";
import { useEffect, useState } from "react";
import { ActivityIndicator, FlatList, Text, View } from "react-native";

export default function Posts() {
  const [posts, setPosts] = useState<PostsList | null>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>("");

  useEffect(() => {
    async function loadPosts() {
      try {
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/posts",
        );
        const data: PostsList = await response.json();
        setPosts(data);
        setIsLoading(false);
        if (!posts) {
          setErrorMessage("No posts");
          setPosts([]);
        }
      } catch (e) {
        setErrorMessage("Could not load posts");
        setIsLoading(false);
      }
    }
    loadPosts();
    console.log("3");
  }, []);

  return (
    <View style={{ flex: 1 }}>
      {isLoading ? (
        <ActivityIndicator size="large" />
      ) : (
        <FlatList
          data={posts}
          keyExtractor={(post) => post.id.toString()}
          ListEmptyComponent={<Text>{errorMessage}</Text>}
          renderItem={({ item }) => (
            <View>
              <Text>{item.title}</Text>
            </View>
          )}
        />
      )}
    </View>
  );
}
