import { AppButton } from "@/components/app-button";
import { useState } from "react";
import { Alert, StyleSheet, Text, TextInput, View } from "react-native";

type Todo = { id: number; title: string; done: boolean };

export default function Index() {
  const [todoTitle, setTodoTitle] = useState("");
  const [todos, setTodos] = useState<Todo[]>([
    { id: 1, title: "Buy milk", done: false },
    { id: 2, title: "Fix socket", done: false },
  ]);
  function addItem() {
    let title = todoTitle.trim();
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
    <View style={styles.main}>
      <Text style={styles.sectionTitle}>Todos</Text>
      <View style={styles.container}>
        {todos.map((todo) => (
          <View key={todo.id} style={styles.item}>
            <Text style={[styles.todoTitle, todo.done && styles.done]}>
              {todo.title}
            </Text>
            <AppButton
              title="Delete"
              onPress={() => confirmDelete(todo)}
              style={styles.delete}
            />
            <AppButton
              title={todo.done ? "Undo" : "Done"}
              onPress={() => toggleItem(todo.id)}
            />
          </View>
        ))}
        <TextInput
          value={todoTitle}
          onChangeText={setTodoTitle}
          placeholder="New todo"
          maxLength={20}
          style={styles.todoBox}
          onSubmitEditing={addItem}
          returnKeyType="done"
          keyboardType="numeric"
        />
        <AppButton title="Add" onPress={addItem} style={styles.addButton} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  main: {
    gap: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
  },
  todoTitle: {
    fontSize: 20,
    flex: 1,
  },
  container: { gap: 5 },
  item: {
    flexDirection: "row",
    alignItems: "center",
    padding: 5,
    gap: 5,
  },
  done: {
    textDecorationLine: "line-through",
    color: "gray",
  },
  delete: { backgroundColor: "red" },
  addButton: { alignSelf: "center" },
  todoBox: {
    borderWidth: 1,
    borderRadius: 10,
    padding: 5,
  },
});
