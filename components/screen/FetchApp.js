import { LinearGradient } from "expo-linear-gradient";
import { useCallback, useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import Animated, { FadeIn } from "react-native-reanimated";
import Icon from "react-native-vector-icons/Feather";
import AppLayout from "./AppLayout";

export default function FetcherApp({ navigation }) {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [dataType, setDataType] = useState("users");

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const response = await fetch(
        `https://jsonplaceholder.typicode.com/${dataType}`,
      );
      const data = await response.json();

      if (dataType === "users") {
        setUsers(data.slice(0, 8));
      } else {
        const postsAsUsers = data.slice(0, 8).map((post) => ({
          id: post.id,
          name: `Post #${post.id}`,
          email: post.title,
          phone: `User ${post.userId}`,
          username: post.body.substring(0, 30) + "...",
        }));
        setUsers(postsAsUsers);
      }
    } catch (_err) {
      setError("Failed to fetch data. Please try again.");
    } finally {
      setLoading(false);
    }
  }, [dataType]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return (
    <AppLayout
      navigation={navigation}
      title="Data Fetcher"
      gradient={["#8b5cf6", "#a855f7"]}
    >
      {/* Controls */}
      <View style={styles.controlCard}>
        <View style={styles.tabContainer}>
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => setDataType("users")}
            style={styles.tab}
          >
            {dataType === "users" ? (
              <LinearGradient
                colors={["#8b5cf6", "#a855f7"]}
                style={styles.activeTab}
              >
                <Text style={styles.activeTabText}>Users</Text>
              </LinearGradient>
            ) : (
              <Text style={styles.inactiveTabText}>Users</Text>
            )}
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => setDataType("posts")}
            style={styles.tab}
          >
            {dataType === "posts" ? (
              <LinearGradient
                colors={["#8b5cf6", "#a855f7"]}
                style={styles.activeTab}
              >
                <Text style={styles.activeTabText}>Posts</Text>
              </LinearGradient>
            ) : (
              <Text style={styles.inactiveTabText}>Posts</Text>
            )}
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          activeOpacity={0.8}
          onPress={fetchData}
          disabled={loading}
        >
          <LinearGradient
            colors={["#8b5cf6", "#a855f7"]}
            style={styles.refreshButton}
          >
            <Icon
              name="refresh-cw"
              size={20}
              color="#fff"
              style={loading && styles.spinning}
            />
            <Text style={styles.refreshText}>
              {loading ? "Loading..." : "Refresh Data"}
            </Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>

      {error ? (
        <View style={styles.errorCard}>
          <Icon name="alert-circle" size={20} color="#f87171" />
          <Text style={styles.errorText}>{error}</Text>
        </View>
      ) : null}

      {loading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#a855f7" />
        </View>
      ) : (
        <FlatList
          data={users}
          keyExtractor={(item) => item.id.toString()}
          contentContainerStyle={styles.list}
          renderItem={({ item, index }) => (
            <Animated.View
              entering={FadeIn.delay(index * 50)}
              style={styles.userCard}
            >
              <LinearGradient
                colors={["#8b5cf6", "#a855f7"]}
                style={styles.avatar}
              >
                <Icon name="user" size={24} color="#fff" />
              </LinearGradient>

              <View style={styles.userInfo}>
                <Text style={styles.userName}>{item.name}</Text>
                <View style={styles.infoRow}>
                  <Icon name="mail" size={14} color="#cbd5e1" />
                  <Text style={styles.userDetail} numberOfLines={1}>
                    {item.email}
                  </Text>
                </View>
                <View style={styles.infoRow}>
                  <Icon name="phone" size={14} color="#cbd5e1" />
                  <Text style={styles.userDetail}>{item.phone}</Text>
                </View>
              </View>
            </Animated.View>
          )}
        />
      )}
    </AppLayout>
  );
}

const styles = StyleSheet.create({
  controlCard: {
    backgroundColor: "rgba(255,255,255,0.1)",
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.2)",
    marginBottom: 16,
  },
  tabContainer: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 12,
  },
  tab: {
    flex: 1,
  },
  activeTab: {
    paddingVertical: 8,
    borderRadius: 12,
    alignItems: "center",
  },
  activeTabText: {
    color: "#fff",
    fontWeight: "600",
  },
  inactiveTabText: {
    color: "#94a3b8",
    fontWeight: "600",
    paddingVertical: 8,
    textAlign: "center",
    backgroundColor: "rgba(255,255,255,0.05)",
    borderRadius: 12,
  },
  refreshButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingVertical: 12,
    borderRadius: 12,
  },
  refreshText: {
    color: "#fff",
    fontWeight: "600",
  },
  spinning: {
    transform: [{ rotate: "360deg" }],
  },
  errorCard: {
    backgroundColor: "rgba(248, 113, 113, 0.2)",
    borderWidth: 1,
    borderColor: "rgba(248, 113, 113, 0.5)",
    borderRadius: 20,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 16,
  },
  errorText: {
    color: "#fca5a5",
    flex: 1,
  },
  loadingContainer: {
    paddingVertical: 40,
    alignItems: "center",
  },
  list: {
    gap: 12,
  },
  userCard: {
    backgroundColor: "rgba(255,255,255,0.1)",
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.2)",
    flexDirection: "row",
    gap: 12,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
  },
  userInfo: {
    flex: 1,
    gap: 4,
  },
  userName: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 4,
  },
  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  userDetail: {
    color: "#cbd5e1",
    fontSize: 14,
    flex: 1,
  },
});
