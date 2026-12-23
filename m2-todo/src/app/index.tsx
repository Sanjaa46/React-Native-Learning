import { useState } from "react";
import { Button, Pressable, StyleSheet, Text, View } from "react-native";

type Todo = { id: number; title: string; done: boolean };

export default function Index() {
  const [todos, setTodos] = useState<Todo[]>([
    { id: 1, title: "Buy milk", done: false },
    { id: 2, title: "Fix socket", done: false },
  ]);
  function addItem() {
    const newTodo: Todo = {
      id: Date.now(),
      title: "Get something",
      done: false,
    };
    setTodos((prev) => [...prev, newTodo]);
  }

  function deleteItem(id: number) {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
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
            <Button title="Delete" onPress={() => deleteItem(todo.id)} />
            <Button
              title={todo.done ? "Undo" : "Done"}
              onPress={() => toggleItem(todo.id)}
            />
          </View>
        ))}
        <Pressable
          onPress={addItem}
          style={({ pressed }) => [styles.add, pressed && styles.addPressed]}
        >
          <Text style={styles.addText}>Add</Text>
        </Pressable>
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
    flex: 1,
  },
  container: {
    flex: 1,
    alignItems: "center",
  },
  item: {
    flexDirection: "row",
    alignItems: "center",
  },
  done: {
    textDecorationLine: "line-through",
    color: "gray",
  },
  add: {
    padding: 10,
    backgroundColor: "lime",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 5,
  },
  addPressed: {
    opacity: 0.6,
  },
  addText: {
    color: "white",
    fontSize: 15,
  },
});
