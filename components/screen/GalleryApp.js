import * as ImagePicker from "expo-image-picker"; // For Expo
import { LinearGradient } from "expo-linear-gradient";
import { useState } from "react";
import {
    Alert,
    FlatList,
    Image,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import Animated, { FadeIn, FadeOut } from "react-native-reanimated";
import Icon from "react-native-vector-icons/Feather";
// import {launchImageLibrary} from 'react-native-image-picker'; // For RN CLI
import AppLayout from "./AppLayout";

export default function GalleryApp({ navigation }) {
  const [images, setImages] = useState([]);
  const maxImages = 5;

  const pickImages = async () => {
    if (images.length >= maxImages) {
      Alert.alert("Maximum reached", "You can only add 5 images");
      return;
    }

    // Request permission
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== "granted") {
      Alert.alert("Permission needed", "Please grant photo library access");
      return;
    }

    // Pick images
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsMultipleSelection: true,
      quality: 0.8,
    });

    if (!result.canceled) {
      const newImages = result.assets
        .slice(0, maxImages - images.length)
        .map((asset) => ({
          id: Date.now() + Math.random(),
          uri: asset.uri,
        }));
      setImages([...images, ...newImages]);
    }

    /* For React Native CLI, use this instead:
    launchImageLibrary(
      {
        mediaType: 'photo',
        selectionLimit: maxImages - images.length,
      },
      (response) => {
        if (response.assets) {
          const newImages = response.assets.map((asset) => ({
            id: Date.now() + Math.random(),
            uri: asset.uri,
          }));
          setImages([...images, ...newImages]);
        }
      }
    );
    */
  };

  const removeImage = (id) => {
    setImages(images.filter((img) => img.id !== id));
  };

  const clearAll = () => {
    Alert.alert("Clear All", "Remove all images?", [
      { text: "Cancel", style: "cancel" },
      { text: "Clear", style: "destructive", onPress: () => setImages([]) },
    ]);
  };

  return (
    <AppLayout
      navigation={navigation}
      title="Gallery"
      gradient={["#d946ef", "#ec4899"]}
    >
      {/* Upload Section */}
      <View style={styles.uploadCard}>
        <View style={styles.countContainer}>
          <Icon name="image" size={20} color="#cbd5e1" />
          <Text style={styles.countText}>
            {images.length} / {maxImages} images
          </Text>
        </View>

        <TouchableOpacity
          activeOpacity={0.8}
          onPress={pickImages}
          disabled={images.length >= maxImages}
        >
          <LinearGradient
            colors={["#d946ef", "#ec4899"]}
            style={[
              styles.uploadButton,
              images.length >= maxImages && styles.uploadButtonDisabled,
            ]}
          >
            <Icon name="upload" size={20} color="#fff" />
            <Text style={styles.uploadButtonText}>Select Images</Text>
          </LinearGradient>
        </TouchableOpacity>

        {images.length >= maxImages && (
          <Text style={styles.maxText}>Maximum number of images reached</Text>
        )}
      </View>

      {/* Gallery Grid */}
      {images.length > 0 ? (
        <>
          <FlatList
            data={images}
            keyExtractor={(item) => item.id.toString()}
            numColumns={2}
            contentContainerStyle={styles.grid}
            columnWrapperStyle={styles.row}
            renderItem={({ item, index }) => (
              <Animated.View
                entering={FadeIn.delay(index * 50)}
                exiting={FadeOut}
                style={styles.imageContainer}
              >
                <View style={styles.imageCard}>
                  <Image source={{ uri: item.uri }} style={styles.image} />

                  {/* Overlay */}
                  <View style={styles.overlay}>
                    <TouchableOpacity
                      onPress={() => removeImage(item.id)}
                      style={styles.removeButton}
                    >
                      <Icon name="x" size={16} color="#fff" />
                    </TouchableOpacity>

                    <View style={styles.badge}>
                      <Text style={styles.badgeText}>#{index + 1}</Text>
                    </View>
                  </View>
                </View>
              </Animated.View>
            )}
          />

          {/* Clear All Button */}
          <TouchableOpacity activeOpacity={0.8} onPress={clearAll}>
            <View style={styles.clearButton}>
              <Text style={styles.clearButtonText}>Clear All Images</Text>
            </View>
          </TouchableOpacity>
        </>
      ) : (
        <View style={styles.emptyState}>
          <LinearGradient
            colors={["#d946ef", "#ec4899"]}
            style={styles.emptyIcon}
          >
            <Icon name="image" size={32} color="#fff" />
          </LinearGradient>
          <Text style={styles.emptyTitle}>No images yet</Text>
          <Text style={styles.emptySubtitle}>
            Tap Select Images to get started
          </Text>
        </View>
      )}
    </AppLayout>
  );
}

const styles = StyleSheet.create({
  uploadCard: {
    backgroundColor: "rgba(255,255,255,0.1)",
    borderRadius: 20,
    padding: 24,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.2)",
    marginBottom: 16,
  },
  countContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    marginBottom: 16,
  },
  countText: {
    color: "#cbd5e1",
    fontSize: 14,
  },
  uploadButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingVertical: 16,
    borderRadius: 12,
  },
  uploadButtonDisabled: {
    opacity: 0.5,
  },
  uploadButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  maxText: {
    color: "#94a3b8",
    fontSize: 12,
    textAlign: "center",
    marginTop: 12,
  },
  grid: {
    paddingBottom: 16,
  },
  row: {
    gap: 16,
    marginBottom: 16,
  },
  imageContainer: {
    flex: 1,
  },
  imageCard: {
    aspectRatio: 1,
    borderRadius: 20,
    overflow: "hidden",
    backgroundColor: "rgba(255,255,255,0.1)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.2)",
  },
  image: {
    width: "100%",
    height: "100%",
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
  },
  removeButton: {
    position: "absolute",
    top: 8,
    right: 8,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#ef4444",
    alignItems: "center",
    justifyContent: "center",
  },
  badge: {
    position: "absolute",
    bottom: 8,
    left: 8,
    backgroundColor: "rgba(0,0,0,0.5)",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  badgeText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "600",
  },
  clearButton: {
    backgroundColor: "rgba(255,255,255,0.1)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.2)",
    borderRadius: 20,
    padding: 16,
    alignItems: "center",
    marginTop: 8,
  },
  clearButtonText: {
    color: "#cbd5e1",
    fontSize: 16,
    fontWeight: "600",
  },
  emptyState: {
    backgroundColor: "rgba(255,255,255,0.05)",
    borderWidth: 2,
    borderStyle: "dashed",
    borderColor: "rgba(255,255,255,0.2)",
    borderRadius: 20,
    padding: 48,
    alignItems: "center",
  },
  emptyIcon: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
  },
  emptyTitle: {
    color: "#cbd5e1",
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 8,
  },
  emptySubtitle: {
    color: "#94a3b8",
    fontSize: 14,
  },
});
