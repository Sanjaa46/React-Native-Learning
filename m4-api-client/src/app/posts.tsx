import { PostsList } from "@/constants/post";
import { useEffect, useState } from "react";
import { Text, View } from "react-native";

export default function Posts() {
  const [post, setPosts] = useState<PostsList>([]);
  useEffect(() => {
    async function loadPosts() {
      console.log("1");
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/posts",
      );
      const posts = await response.json();
      console.log("2");
    }
    loadPosts();
    console.log("3");
  });
  return (
    <View>
      <Text>This is posts screen</Text>
    </View>
  );
}
