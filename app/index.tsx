import { getPosts } from "../services/api";
import { useEffect, useState } from "react";
import {
  Pressable,
  ScrollView,
  Text,
  View,
  StyleSheet,
  Button,
} from "react-native";
import { router } from "expo-router";

export default function Index() {
  const [posts, setPosts] = useState<any[]>([]);

  useEffect(() => {
    getAllPosts();
  }, []);

  const getAllPosts = () => {
    getPosts().then((res) => {
      if (res.status === 200) {
        setPosts(res.data);
        //console.log(res.data);
      } else {
        //console.log("error");
      }
    });
  };

  return (
    <View style={styles.container}>
      <Button
        onPress={() => router.push("/addPost")}
        title="+ Add New Post"
      />
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {posts.map((post) => (
          <Pressable
            key={post.id}
            style={({ pressed }) => [
              styles.card,
              pressed && styles.cardPressed,
            ]}
            onPress={() =>
              router.push({
                pathname: "/postDetail",
                params: {
                  id: post.id,
                  userId: post.userId,
                },
              })
            }
          >
            <Text style={styles.postId}>#{post.id}</Text>
            <Text style={styles.postTitle}>{post.title}</Text>
            <Text style={styles.postBody} numberOfLines={2}>
              {post.body}
            </Text>
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F7FA",
  },
  scrollContent: {
    padding: 16,
    gap: 12,
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 3,
    borderLeftWidth: 4,
    borderLeftColor: "#0099ff",
  },
  cardPressed: {
    opacity: 0.85,
    transform: [{ scale: 0.99 }],
  },
  postId: {
    fontSize: 12,
    color: "#0099ff",
    fontWeight: "600",
    marginBottom: 4,
  },
  postTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#1A1A2E",
    marginBottom: 6,
    textTransform: "capitalize",
  },
  postBody: {
    fontSize: 13,
    color: "#6B7280",
    lineHeight: 18,
  },
});
