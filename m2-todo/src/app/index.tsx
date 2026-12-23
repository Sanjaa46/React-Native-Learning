import { useState } from "react";
import { Button, StyleSheet, Text, View } from "react-native";

type Todo = { id: number; title: string; done: boolean };

export default function Index() {
  const [todos, setTodos] = useState<Todo[]>([
    { id: 1, title: "Buy milk", done: false },
    { id: 2, title: "Fix socket", done: false },
  ]);
  function addItem() {
    const newTodo = { id: Date.now(), title: "Get something", done: false };
    setTodos([...todos, newTodo]);
  }
  function deleteItem(id: number) {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  }
  return (
    <View>
      <Text style={{ fontSize: 20, fontWeight: "bold", marginBottom: 10 }}>
        Todos
      </Text>
      <View>
        {todos.map((todo) => (
          <View key={todo.id}>
            <Text>{todo.title}</Text>
            <Button title="Delete" onPress={() => deleteItem(todo.id)} />
          </View>
        ))}
        <Button title="Add" onPress={addItem} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({});
