import { AppButton } from "@/components/app-button";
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
  TextInput,
  View,
} from "react-native";

export default function Index() {
  const headerHeight = useHeaderHeight();
  const [todoTitle, setTodoTitle] = useState("");
  const [todos, setTodos] = useState<Todo[]>([
    { id: 1, title: "Buy milk", done: false },
    { id: 2, title: "Fix socket", done: false },
  ]);
  function addItem() {
    const title = todoTitle.trim();
    if (title.length == 0) {
      return;
    }
    const newTodo: Todo = {
      id: Date.now(),
      title: title,
      done: false,
    };
    setTodos((prev) => [...prev, newTodo]);
    setTodoTitle("");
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
      <Text style={styles.sectionTitle}>Todos</Text>
      <FlatList
        keyboardShouldPersistTaps="handled"
        ListEmptyComponent={
          <View>
            <Text style={styles.listEmpty}>No todos yet</Text>
            <Text style={[styles.listEmpty, styles.listEmptyHint]}>
              Type one below and tap Add
            </Text>
          </View>
        }
        style={styles.container}
        contentContainerStyle={styles.listContent}
        data={todos}
        keyExtractor={(todo) => todo.id.toString()}
        renderItem={({ item }) => (
          <TodoItem
            item={item}
            onDelete={confirmDelete}
            onToggle={toggleItem}
          />
        )}
      />
      <View style={styles.todoBoxContainer}>
        <TextInput
          value={todoTitle}
          onChangeText={setTodoTitle}
          placeholder="New todo"
          maxLength={20}
          style={styles.todoBox}
          onSubmitEditing={addItem}
          returnKeyType="done"
        />
        <AppButton title="Add" onPress={addItem} style={styles.addButton} />
      </View>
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
  container: { flex: 1 },
  listContent: { gap: 5 },
  listEmpty: { fontSize: 18, alignSelf: "center", opacity: 0.5 },
  listEmptyHint: { fontSize: 14 },
  addButton: { alignSelf: "center" },
  todoBoxContainer: { flexDirection: "row", margin: 5, gap: 5 },
  todoBox: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 10,
    padding: 5,
  },
});
