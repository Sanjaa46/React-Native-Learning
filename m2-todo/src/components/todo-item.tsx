import { AppButton } from "@/components/app-button";
import { Todo } from "@/types/todo";
import { StyleSheet, Text, View } from "react-native";

type TodoItemProps = {
  todo: Todo;
  onToggle: (id: number) => void;
  onDelete: (todo: Todo) => void;
};

export function TodoItem({ todo, onToggle, onDelete }: TodoItemProps) {
  return (
    <View style={styles.todo}>
      <Text style={[styles.todoTitle, todo.done && styles.done]}>
        {todo.title}
      </Text>
      <AppButton
        title="Delete"
        onPress={() => onDelete(todo)}
        style={styles.delete}
      />
      <AppButton
        title={todo.done ? "Undo" : "Done"}
        onPress={() => onToggle(todo.id)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  todoTitle: {
    fontSize: 20,
    flex: 1,
  },
  todo: {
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
});
