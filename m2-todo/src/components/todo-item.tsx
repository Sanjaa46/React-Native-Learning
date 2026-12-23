import { AppButton } from "@/components/app-button";
import { Todo } from "@/types/todo";
import { StyleSheet, Text, View } from "react-native";

type TodoItemProps = {
  item: Todo;
  onToggle: (id: number) => void;
  onDelete: (item: Todo) => void;
};

export function TodoItem({ item, onToggle, onDelete }: TodoItemProps) {
  return (
    <View style={styles.item}>
      <Text style={[styles.todoTitle, item.done && styles.done]}>
        {item.title}
      </Text>
      <AppButton
        title="Delete"
        onPress={() => onDelete(item)}
        style={styles.delete}
      />
      <AppButton
        title={item.done ? "Undo" : "Done"}
        onPress={() => onToggle(item.id)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  todoTitle: {
    fontSize: 20,
    flex: 1,
  },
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
});
