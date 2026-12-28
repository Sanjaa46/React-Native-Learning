import { PostsList } from "@/constants/post";
import { useEffect, useState } from "react";
import { FlatList, Text, View } from "react-native";

export default function Posts() {
  const [posts, setPosts] = useState<PostsList>([]);
  useEffect(() => {
    async function loadPosts() {
      console.log("1");
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/posts",
      );
      const posts: PostsList = await response.json();
      setPosts(posts);
      console.log("2");
    }
    loadPosts();
    console.log("3");
  }, []);
  return (
    <View>
      <Text>This is posts screen</Text>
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
    </View>
  );
}
