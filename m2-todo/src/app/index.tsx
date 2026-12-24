import { TodoFilter } from "@/components/todo-filter";
import { TodoInput } from "@/components/todo-input";
import { TodoItem } from "@/components/todo-item";
import { TodoListEmpty } from "@/components/todo-list-empty";
import { Filter, Todo } from "@/types/todo";
import { getVisibleTodos } from "@/utils/todo-helpers";
import { useHeaderHeight } from "expo-router/react-navigation";
import { useState } from "react";
import {
  Alert,
  FlatList,
  KeyboardAvoidingView,
  StyleSheet,
  Text,
} from "react-native";

export default function Index() {
  const headerHeight = useHeaderHeight();
  const [todos, setTodos] = useState<Todo[]>([
    { id: 1, title: "Buy milk", done: false },
    { id: 2, title: "Fix socket", done: false },
  ]);
  const [filter, setFilter] = useState<Filter>("all");

  const visibleTodos = getVisibleTodos(todos, filter);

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
        Todos ({getVisibleTodos(todos, "active").length})
      </Text>
      <TodoFilter filter={filter} onPress={setFilter} />
      <FlatList
        keyboardShouldPersistTaps="handled"
        ListEmptyComponent={<TodoListEmpty filter={filter} />}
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
    padding: 10,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
  },
  container: { flex: 1 },
  listContent: { gap: 5 },
});
