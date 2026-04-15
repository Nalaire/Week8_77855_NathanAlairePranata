import { getPostDetail, getUserDetail, getPostComments } from '@/services/api';
import { useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import {
  Text,
  View,
  ScrollView,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';

export default function PostDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { userId } = useLocalSearchParams<{ userId: string }>();

  const [user, setUser] = useState<any>(null);
  const [post, setPost] = useState<any>(null);
  const [comments, setComments] = useState<any[]>([]);
  const [loadingComments, setLoadingComments] = useState(true);

  useEffect(() => {
    if (id) {
      getPostDetailData();
      getUserData();
      getCommentsData();
    }
  }, []);

  const getUserData = () => {
    getUserDetail(Number(userId)).then((res) => {
      if (res.status === 200) {
        setUser(res.data);
      }
    });
  };

  const getPostDetailData = () => {
    getPostDetail(Number(id)).then((res) => {
      if (res.status === 200) {
        setPost(res.data);
      }
    });
  };

  const getCommentsData = () => {
    setLoadingComments(true);
    getPostComments(Number(id))
      .then((res) => {
        if (res.status === 200) {
          setComments(res.data);
          //console.log("Comments:", res.data);
        }
      })
      .finally(() => setLoadingComments(false));
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>

      <View style={styles.postCard}>
        <Text style={styles.postTitle}>{post?.title}</Text>
        <Text style={styles.postBody}>{post?.body}</Text>
      </View>

      <View style={styles.authorCard}>
        <View style={styles.authorInfo}>
          <Text style={styles.authorLabel}>Post Created By</Text>
          <Text style={styles.authorName}>{user?.name}</Text>
          <Text style={styles.authorEmail}>{user?.email}</Text>
        </View>
      </View>

      <View style={styles.commentsSection}>
        <Text style={styles.commentsTitle}>
          Comments ({comments.length})
        </Text>

        {loadingComments ? (
          <ActivityIndicator
            size="small"
            color="#0099ff"
            style={{ marginTop: 16 }}
          />
        ) : comments.length === 0 ? (
          <Text style={styles.noComments}>No comments yet.</Text>
        ) : (
          comments.map((comment) => (
            <View key={comment.id} style={styles.commentCard}>

              <View style={styles.commentHeader}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.commentName} numberOfLines={1}>
                    {comment.name}
                  </Text>
                  <Text style={styles.commentEmail}>{comment.email}</Text>
                </View>
              </View>

              <Text style={styles.commentBody}>{comment.body}</Text>
            </View>
          ))
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F7FA",
  },
  content: {
    padding: 16,
    paddingBottom: 40,
  },
  postCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    padding: 20,
    marginBottom: 14,
    borderLeftWidth: 4,
    borderLeftColor: "#0099ff",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 3,
  },
  postTitle: {
    fontSize: 20,
    fontWeight: "800",
    color: "#1A1A2E",
    marginBottom: 10,
    textTransform: "capitalize",
    lineHeight: 26,
  },
  postBody: {
    fontSize: 14,
    color: "#4B5563",
    lineHeight: 22,
  },
  authorCard: {
    backgroundColor: "#EEF2FF",
    borderRadius: 14,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
    gap: 14,
  },
  authorInfo: {
    flex: 1,
  },
  authorLabel: {
    fontSize: 11,
    color: "#0099ff",
    fontWeight: "600",
    textTransform: "uppercase",
    letterSpacing: 0.6,
    marginBottom: 2,
  },
  authorName: {
    fontSize: 16,
    fontWeight: "700",
    color: "#1A1A2E",
  },
  authorEmail: {
    fontSize: 13,
    color: "#6B7280",
    marginTop: 2,
  },
  commentsSection: {
    gap: 12,
  },
  commentsTitle: {
    fontSize: 17,
    fontWeight: "700",
    color: "#1A1A2E",
    marginBottom: 4,
  },
  noComments: {
    color: "#9CA3AF",
    fontStyle: "italic",
    textAlign: "center",
    marginTop: 12,
  },
  commentCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 14,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 2,
  },
  commentHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 10,
  },
  commentName: {
    fontSize: 14,
    fontWeight: "600",
    color: "#1A1A2E",
  },
  commentEmail: {
    fontSize: 12,
    color: "#9CA3AF",
    marginTop: 1,
  },
  commentBody: {
    fontSize: 13,
    color: "#4B5563",
    lineHeight: 20,
  },
});
