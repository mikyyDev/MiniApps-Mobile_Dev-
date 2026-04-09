import AsyncStorage from "@react-native-async-storage/async-storage";
import { LinearGradient } from "expo-linear-gradient";
import { useEffect, useMemo, useState } from "react";
import {
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import Animated, { FadeIn, FadeInDown } from "react-native-reanimated";
import Icon from "react-native-vector-icons/Feather";

const STORAGE_KEYS = {
  favorites: "@miniapp:favorites",
  recents: "@miniapp:recents",
};

const RECENT_LIMIT = 3;

const apps = [
  {
    id: 1,
    name: "Counter",
    description: "Simple counter with step control",
    icon: "dollar-sign",
    screen: "Counter",
    colors: ["#a855f7", "#ec4899"],
  },
  {
    id: 2,
    name: "Todo List",
    description: "Manage your daily tasks",
    icon: "check-square",
    screen: "Todo",
    colors: ["#3b82f6", "#06b6d4"],
  },
  {
    id: 3,
    name: "Data Fetcher",
    description: "Fetch and display user data",
    icon: "download",
    screen: "Fetcher",
    colors: ["#8b5cf6", "#a855f7"],
  },
  {
    id: 4,
    name: "Gallery",
    description: "Upload and view your images",
    icon: "image",
    screen: "Gallery",
    colors: ["#d946ef", "#ec4899"],
  },
  {
    id: 5,
    name: "Quiz",
    description: "Test your knowledge",
    icon: "zap",
    screen: "Quiz",
    colors: ["#6366f1", "#3b82f6"],
  },
];

function AppCard({
  app,
  index,
  isFavorite,
  onPress,
  onToggleFavorite,
  compact = false,
}) {
  return (
    <Animated.View entering={FadeInDown.delay(index * 90).duration(500)}>
      <TouchableOpacity activeOpacity={0.8} onPress={onPress}>
        <View style={[styles.card, compact && styles.cardCompact]}>
          <LinearGradient
            colors={["rgba(255,255,255,0.12)", "rgba(255,255,255,0.05)"]}
            style={styles.cardGradient}
          >
            <View style={styles.cardTopRow}>
              <LinearGradient colors={app.colors} style={styles.iconContainer}>
                <Icon name={app.icon} size={compact ? 22 : 28} color="#fff" />
              </LinearGradient>

              <TouchableOpacity
                activeOpacity={0.8}
                hitSlop={10}
                onPress={(event) => {
                  event?.stopPropagation?.();
                  onToggleFavorite();
                }}
                style={styles.favoriteButton}
              >
                <Icon
                  name="heart"
                  size={18}
                  color={isFavorite ? "#fb7185" : "rgba(255,255,255,0.55)"}
                />
              </TouchableOpacity>
            </View>

            <View style={styles.cardContent}>
              <View style={styles.textContent}>
                <Text style={styles.appName}>{app.name}</Text>
                <Text style={styles.appDescription}>{app.description}</Text>
              </View>

              <View style={styles.arrow}>
                <Icon name="chevron-right" size={20} color="#fff" />
              </View>
            </View>
          </LinearGradient>
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
}

export default function Home({ navigation }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [favorites, setFavorites] = useState([]);
  const [recents, setRecents] = useState([]);
  const [hasHydrated, setHasHydrated] = useState(false);

  useEffect(() => {
    let isActive = true;

    async function loadLauncherState() {
      try {
        const [storedFavorites, storedRecents] = await Promise.all([
          AsyncStorage.getItem(STORAGE_KEYS.favorites),
          AsyncStorage.getItem(STORAGE_KEYS.recents),
        ]);

        if (!isActive) {
          return;
        }

        setFavorites(storedFavorites ? JSON.parse(storedFavorites) : []);
        setRecents(storedRecents ? JSON.parse(storedRecents) : []);
      } catch {
        if (isActive) {
          setFavorites([]);
          setRecents([]);
        }
      } finally {
        if (isActive) {
          setHasHydrated(true);
        }
      }
    }

    loadLauncherState();

    return () => {
      isActive = false;
    };
  }, []);

  const appByScreen = useMemo(() => {
    return apps.reduce((lookup, app) => {
      lookup[app.screen] = app;
      return lookup;
    }, {});
  }, []);

  const favoriteSet = useMemo(() => new Set(favorites), [favorites]);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const matchesQuery = (app) => {
    if (!normalizedQuery) {
      return true;
    }

    return (
      app.name.toLowerCase().includes(normalizedQuery) ||
      app.description.toLowerCase().includes(normalizedQuery)
    );
  };

  const filteredApps = apps.filter(matchesQuery);
  const favoriteApps = filteredApps.filter((app) =>
    favoriteSet.has(app.screen),
  );
  const recentApps = recents
    .map((screen) => appByScreen[screen])
    .filter(Boolean)
    .filter(matchesQuery);

  const handleOpenApp = async (screen) => {
    navigation.navigate(screen);

    setRecents((currentRecents) => {
      const nextRecents = [
        screen,
        ...currentRecents.filter((item) => item !== screen),
      ].slice(0, RECENT_LIMIT);

      void AsyncStorage.setItem(
        STORAGE_KEYS.recents,
        JSON.stringify(nextRecents),
      );
      return nextRecents;
    });
  };

  const toggleFavorite = (screen) => {
    setFavorites((currentFavorites) => {
      const isAlreadyFavorite = currentFavorites.includes(screen);
      const nextFavorites = isAlreadyFavorite
        ? currentFavorites.filter((item) => item !== screen)
        : [screen, ...currentFavorites];

      void AsyncStorage.setItem(
        STORAGE_KEYS.favorites,
        JSON.stringify(nextFavorites),
      );
      return nextFavorites;
    });
  };

  return (
    <LinearGradient
      colors={["#0f172a", "#581c87", "#0f172a"]}
      style={styles.container}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <Animated.View entering={FadeIn.duration(600)} style={styles.header}>
          <View style={styles.headerRow}>
            <Icon name="zap" size={32} color="#c084fc" />
            <Text style={styles.title}>MiniAPP</Text>
            <Icon name="zap" size={32} color="#f9a8d4" />
          </View>
          <Text style={styles.subtitle}>Choose an app to get started</Text>
        </Animated.View>

        <View style={styles.searchCard}>
          <Icon name="search" size={18} color="#cbd5e1" />
          <TextInput
            placeholder="Search apps"
            placeholderTextColor="#94a3b8"
            style={styles.searchInput}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {searchQuery ? (
            <TouchableOpacity onPress={() => setSearchQuery("")} hitSlop={10}>
              <Icon name="x" size={18} color="#cbd5e1" />
            </TouchableOpacity>
          ) : null}
        </View>

        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>{apps.length}</Text>
            <Text style={styles.statLabel}>Apps</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>{favorites.length}</Text>
            <Text style={styles.statLabel}>Saved</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>{recents.length}</Text>
            <Text style={styles.statLabel}>Recent</Text>
          </View>
        </View>

        {hasHydrated && recentApps.length > 0 ? (
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Recently opened</Text>
              <Text style={styles.sectionMeta}>{recentApps.length}</Text>
            </View>

            <View style={styles.sectionList}>
              {recentApps.map((app, index) => (
                <AppCard
                  key={`recent-${app.screen}`}
                  app={app}
                  index={index}
                  compact
                  isFavorite={favoriteSet.has(app.screen)}
                  onPress={() => handleOpenApp(app.screen)}
                  onToggleFavorite={() => toggleFavorite(app.screen)}
                />
              ))}
            </View>
          </View>
        ) : null}

        {hasHydrated && favoriteApps.length > 0 ? (
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Favorites</Text>
              <Text style={styles.sectionMeta}>{favoriteApps.length}</Text>
            </View>

            <View style={styles.sectionList}>
              {favoriteApps.map((app, index) => (
                <AppCard
                  key={`favorite-${app.screen}`}
                  app={app}
                  index={index}
                  compact
                  isFavorite={favoriteSet.has(app.screen)}
                  onPress={() => handleOpenApp(app.screen)}
                  onToggleFavorite={() => toggleFavorite(app.screen)}
                />
              ))}
            </View>
          </View>
        ) : null}

        <View style={styles.appsContainer}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>All apps</Text>
            <Text style={styles.sectionMeta}>{filteredApps.length}</Text>
          </View>

          {filteredApps.length > 0 ? (
            <View style={styles.sectionList}>
              {filteredApps.map((app, index) => (
                <AppCard
                  key={app.id}
                  app={app}
                  index={index}
                  isFavorite={favoriteSet.has(app.screen)}
                  onPress={() => handleOpenApp(app.screen)}
                  onToggleFavorite={() => toggleFavorite(app.screen)}
                />
              ))}
            </View>
          ) : (
            <View style={styles.emptyState}>
              <Icon name="search" size={20} color="#cbd5e1" />
              <Text style={styles.emptyStateText}>
                No apps match "{searchQuery.trim()}"
              </Text>
            </View>
          )}
        </View>
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingTop: 60,
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  header: {
    marginBottom: 32,
    alignItems: "center",
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 16,
  },
  title: {
    fontSize: 36,
    fontWeight: "bold",
    color: "#c084fc",
  },
  subtitle: {
    fontSize: 14,
    color: "#94a3b8",
  },
  searchCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    borderRadius: 18,
    paddingHorizontal: 16,
    paddingVertical: 14,
    marginBottom: 18,
    backgroundColor: "rgba(15, 23, 42, 0.6)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.12)",
  },
  searchInput: {
    flex: 1,
    color: "#fff",
    fontSize: 15,
  },
  statsRow: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 24,
  },
  statCard: {
    flex: 1,
    borderRadius: 18,
    paddingVertical: 14,
    paddingHorizontal: 12,
    backgroundColor: "rgba(255,255,255,0.08)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.12)",
    alignItems: "center",
  },
  statValue: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "700",
  },
  statLabel: {
    color: "#cbd5e1",
    fontSize: 12,
    marginTop: 2,
  },
  section: {
    marginBottom: 22,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  sectionTitle: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
  },
  sectionMeta: {
    color: "#94a3b8",
    fontSize: 13,
  },
  sectionList: {
    gap: 12,
  },
  appsContainer: {
    gap: 12,
  },
  card: {
    borderRadius: 20,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.2)",
  },
  cardCompact: {
    borderRadius: 18,
  },
  cardGradient: {
    padding: 20,
  },
  cardTopRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 14,
  },
  iconContainer: {
    width: 56,
    height: 56,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  textContent: {
    flex: 1,
  },
  cardContent: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
  },
  appName: {
    fontSize: 18,
    fontWeight: "600",
    color: "#fff",
    marginBottom: 4,
  },
  appDescription: {
    fontSize: 14,
    color: "#cbd5e1",
  },
  arrow: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "rgba(255,255,255,0.1)",
    alignItems: "center",
    justifyContent: "center",
  },
  favoriteButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(255,255,255,0.08)",
  },
  emptyState: {
    paddingVertical: 24,
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.1)",
    backgroundColor: "rgba(255,255,255,0.04)",
  },
  emptyStateText: {
    color: "#cbd5e1",
    fontSize: 14,
  },
});
