import { ReactNode } from "react";
import { StyleSheet, View } from "react-native";

import { ThemedView } from "@/components/themed-view";

type ParallaxScrollViewProps = {
  children: ReactNode;
  headerBackgroundColor: { light: string; dark: string };
  headerImage: ReactNode;
};

export default function ParallaxScrollView({
  children,
  headerBackgroundColor,
  headerImage,
}: ParallaxScrollViewProps) {
  return (
    <ThemedView style={styles.container}>
      <View
        style={[
          styles.header,
          { backgroundColor: headerBackgroundColor.light },
        ]}
      >
        {headerImage}
      </View>
      <View style={styles.content}>{children}</View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    minHeight: 220,
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },
  content: {
    flex: 1,
    padding: 16,
    gap: 16,
  },
});
