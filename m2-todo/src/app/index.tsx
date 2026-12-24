import { AppButton } from "@/components/app-button";
import { TodoInput } from "@/components/todo-input";
import { TodoItem } from "@/components/todo-item";
import { Todo } from "@/types/todo";
import { useHeaderHeight } from "expo-router/react-navigation";
import { useState } from "react";
import {
  Alert,
  FlatList,
  KeyboardAvoidingView,
  StyleSheet,
  Text,
  View,
} from "react-native";

type Filter = "all" | "active" | "done";

export default function Index() {
  const headerHeight = useHeaderHeight();
  const [todos, setTodos] = useState<Todo[]>([
    { id: 1, title: "Buy milk", done: false },
    { id: 2, title: "Fix socket", done: false },
  ]);
  const [filter, setFilter] = useState<Filter>("all");

  const visibleTodos = getVisibleTodos(filter);

  function getVisibleTodos(filter: Filter = "all") {
    if (filter === "active") {
      return todos.filter((todo) => !todo.done);
    } else if (filter === "done") {
      return todos.filter((todo) => todo.done);
    } else {
      return todos;
    }
  }

  function addItem(title: string) {
    const todo: Todo = {
      id: Date.now(),
      title,
      done: false,
    };
    setTodos((prev) => [...prev, todo]);
  }

  function deleteItem(id: number) {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  }

  function confirmDelete(todo: Todo) {
    Alert.alert(
      "Delete?",
      `Are you sure you want to delete this '${todo.title}' item?`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: () => deleteItem(todo.id),
        },
      ],
      { cancelable: true },
    );
  }

  function toggleItem(id: number) {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, done: !todo.done } : todo,
      ),
    );
  }

  return (
    <KeyboardAvoidingView
      behavior="padding"
      keyboardVerticalOffset={headerHeight}
      style={styles.main}
    >
      <Text style={styles.sectionTitle}>
        Todos ({todos.filter((todo) => !todo.done).length})
      </Text>
      <View style={styles.filterContainer}>
        <AppButton
          title="All"
          onPress={() => setFilter("all")}
          style={filter === "all" && styles.activeFilter}
        />
        <AppButton
          title="Active"
          onPress={() => setFilter("active")}
          style={filter === "active" && styles.activeFilter}
        />
        <AppButton
          title="Done"
          onPress={() => setFilter("done")}
          style={filter === "done" && styles.activeFilter}
        />
      </View>
      <FlatList
        keyboardShouldPersistTaps="handled"
        ListEmptyComponent={() => (
          <View>
            <Text
              style={[
                styles.listEmpty,
                filter !== "all" && styles.listEmptyHint,
              ]}
            >
              {filter === "all" ? "No todos yet" : "Nothing here"}
            </Text>
            {filter === "all" && (
              <Text style={[styles.listEmpty, styles.listEmptyHint]}>
                Type one below and tap Add
              </Text>
            )}
          </View>
        )}
        style={styles.container}
        contentContainerStyle={styles.listContent}
        data={visibleTodos}
        keyExtractor={(todo) => todo.id.toString()}
        renderItem={({ item }) => (
          <TodoItem
            todo={item}
            onDelete={confirmDelete}
            onToggle={toggleItem}
          />
        )}
      />
      <TodoInput onAdd={addItem} />
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  main: {
    gap: 20,
    flex: 1,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
  },
  filterContainer: {
    flexDirection: "row",
    gap: 10,
    justifyContent: "center",
  },
  activeFilter: {
    backgroundColor: "lightblue",
  },
  container: { flex: 1 },
  listContent: { gap: 5 },
  listEmpty: { fontSize: 18, alignSelf: "center", opacity: 0.5 },
  listEmptyHint: { fontSize: 14 },
});
