import { LinearGradient } from "expo-linear-gradient";
import { useState } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import Animated, { FadeInUp } from "react-native-reanimated";
import Icon from "react-native-vector-icons/Feather";
import AppLayout from "./AppLayout";

export default function CounterApp({ navigation }) {
  const [count, setCount] = useState(0);
  const [step, setStep] = useState("1");

  const increment = () => setCount(count + parseInt(step || "1"));
  const decrement = () => setCount(count - parseInt(step || "1"));
  const reset = () => setCount(0);

  return (
    <AppLayout
      navigation={navigation}
      title="Counter"
      gradient={["#a855f7", "#ec4899"]}
    >
      <Animated.View entering={FadeInUp.duration(500)} style={styles.container}>
        <View style={styles.displayCard}>
          <Text style={styles.label}>Current Value</Text>
          <Animated.Text style={styles.counterText}>{count}</Animated.Text>={" "}
          <View style={styles.inputContainer}>
            <Text style={styles.inputLabel}>Step Size</Text>
            <TextInput
              style={styles.input}
              value={step}
              onChangeText={setStep}
              keyboardType="numeric"
              placeholderTextColor="#94a3b8"
            />
          </View>
        </View>

        <View style={styles.buttonRow}>
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={decrement}
            style={styles.button}
          >
            <LinearGradient
              colors={["#ef4444", "#ec4899"]}
              style={styles.buttonGradient}
            >
              <Icon name="minus" size={32} color="#fff" />
              <Text style={styles.buttonText}>Decrease</Text>
            </LinearGradient>
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.8}
            onPress={increment}
            style={styles.button}
          >
            <LinearGradient
              colors={["#a855f7", "#3b82f6"]}
              style={styles.buttonGradient}
            >
              <Icon name="plus" size={32} color="#fff" />
              <Text style={styles.buttonText}>Increase</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>

        <TouchableOpacity activeOpacity={0.8} onPress={reset}>
          <View style={styles.resetButton}>
            <Icon name="rotate-ccw" size={20} color="#cbd5e1" />
            <Text style={styles.resetText}>Reset Counter</Text>
          </View>
        </TouchableOpacity>
      </Animated.View>
    </AppLayout>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 16,
  },
  displayCard: {
    backgroundColor: "rgba(255,255,255,0.1)",
    borderRadius: 24,
    padding: 32,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.2)",
    alignItems: "center",
  },
  label: {
    color: "#cbd5e1",
    fontSize: 14,
    marginBottom: 8,
  },
  counterText: {
    fontSize: 72,
    fontWeight: "bold",
    color: "#c084fc",
    marginBottom: 32,
  },
  inputContainer: {
    width: "100%",
  },
  inputLabel: {
    color: "#cbd5e1",
    fontSize: 14,
    marginBottom: 8,
    textAlign: "center",
  },
  input: {
    backgroundColor: "rgba(255,255,255,0.05)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.2)",
    borderRadius: 12,
    padding: 12,
    color: "#fff",
    fontSize: 16,
    textAlign: "center",
  },
  buttonRow: {
    flexDirection: "row",
    gap: 16,
  },
  button: {
    flex: 1,
    borderRadius: 20,
    overflow: "hidden",
  },
  buttonGradient: {
    padding: 24,
    alignItems: "center",
    gap: 8,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  resetButton: {
    backgroundColor: "rgba(255,255,255,0.1)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.2)",
    borderRadius: 20,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  resetText: {
    color: "#cbd5e1",
    fontSize: 16,
    fontWeight: "500",
  },
});
