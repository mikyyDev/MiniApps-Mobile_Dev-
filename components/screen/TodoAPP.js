import { LinearGradient } from "expo-linear-gradient";
import { useState } from "react";
import {
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import Animated, { FadeInRight, FadeOutLeft } from "react-native-reanimated";
import Icon from "react-native-vector-icons/Feather";
import AppLayout from "./AppLayout";

export default function TodoApp({ navigation }) {
  const [todos, setTodos] = useState([
    { id: "1", text: "Design the UI mockups", completed: true },
    { id: "2", text: "Build the React components", completed: false },
    { id: "3", text: "Test on mobile devices", completed: false },
  ]);
  const [input, setInput] = useState("");

  const addTodo = () => {
    if (input.trim()) {
      setTodos([
        ...todos,
        { id: Date.now().toString(), text: input, completed: false },
      ]);
      setInput("");
    }
  };

  const toggleTodo = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    );
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const completedCount = todos.filter((t) => t.completed).length;

  return (
    <AppLayout
      navigation={navigation}
      title="My Tasks"
      gradient={["#3b82f6", "#06b6d4"]}
    >
      <LinearGradient colors={["#3b82f6", "#06b6d4"]} style={styles.statsCard}>
        <View style={styles.statItem}>
          <Text style={styles.statLabel}>Total Tasks</Text>
          <Text style={styles.statValue}>{todos.length}</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={styles.statLabel}>Completed</Text>
          <Text style={styles.statValue}>{completedCount}</Text>
        </View>
      </LinearGradient>

      <View style={styles.inputCard}>
        <TextInput
          style={styles.input}
          value={input}
          onChangeText={setInput}
          placeholder="Add a new task..."
          placeholderTextColor="#94a3b8"
          onSubmitEditing={addTodo}
        />
        <TouchableOpacity activeOpacity={0.8} onPress={addTodo}>
          <LinearGradient
            colors={["#3b82f6", "#06b6d4"]}
            style={styles.addButton}
          >
            <Icon name="plus" size={20} color="#fff" />
            <Text style={styles.addButtonText}>Add</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>

      <FlatList
        data={todos}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <Animated.View
            entering={FadeInRight}
            exiting={FadeOutLeft}
            style={styles.todoCard}
          >
            <TouchableOpacity
              onPress={() => toggleTodo(item.id)}
              style={[
                styles.checkbox,
                item.completed && styles.checkboxChecked,
              ]}
            >
              {item.completed && <Icon name="check" size={16} color="#fff" />}
            </TouchableOpacity>

            <Text
              style={[
                styles.todoText,
                item.completed && styles.todoTextCompleted,
              ]}
            >
              {item.text}
            </Text>

            <TouchableOpacity onPress={() => deleteTodo(item.id)}>
              <View style={styles.deleteButton}>
                <Icon name="trash-2" size={16} color="#f87171" />
              </View>
            </TouchableOpacity>
          </Animated.View>
        )}
      />
    </AppLayout>
  );
}

const styles = StyleSheet.create({
  statsCard: {
    borderRadius: 20,
    padding: 24,
    flexDirection: "row",
    justifyContent: "space-around",
    marginBottom: 16,
  },
  statItem: {
    alignItems: "center",
  },
  statLabel: {
    color: "rgba(255,255,255,0.9)",
    fontSize: 14,
  },
  statValue: {
    color: "#fff",
    fontSize: 32,
    fontWeight: "bold",
  },
  inputCard: {
    backgroundColor: "rgba(255,255,255,0.1)",
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.2)",
    flexDirection: "row",
    gap: 8,
    marginBottom: 16,
  },
  input: {
    flex: 1,
    color: "#fff",
    fontSize: 16,
  },
  addButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 12,
  },
  addButtonText: {
    color: "#fff",
    fontWeight: "600",
  },
  list: {
    gap: 12,
  },
  todoCard: {
    backgroundColor: "rgba(255,255,255,0.1)",
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.2)",
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: "rgba(255,255,255,0.3)",
    alignItems: "center",
    justifyContent: "center",
  },
  checkboxChecked: {
    backgroundColor: "#3b82f6",
    borderColor: "#3b82f6",
  },
  todoText: {
    flex: 1,
    color: "#fff",
    fontSize: 16,
  },
  todoTextCompleted: {
    textDecorationLine: "line-through",
    opacity: 0.5,
  },
  deleteButton: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: "rgba(248, 113, 113, 0.2)",
    alignItems: "center",
    justifyContent: "center",
  },
});
