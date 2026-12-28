import { PostsList } from "@/constants/post";
import { useEffect, useState } from "react";
import { ActivityIndicator, FlatList, Text, View } from "react-native";

export default function Posts() {
  const [posts, setPosts] = useState<PostsList>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadPosts() {
      console.log("1");
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/posts",
      );
      const data: PostsList = await response.json();
      setPosts(data);
      setIsLoading(false);
    }
    loadPosts();
    console.log("3");
  }, []);

  return (
    <View style={{ flex: 1 }}>
      <Text>This is posts screen</Text>
      {isLoading ? (
        <ActivityIndicator size="large" />
      ) : (
        <FlatList
          data={posts}
          keyExtractor={(post) => post.id.toString()}
          ListEmptyComponent={<Text>Nothing</Text>}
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
