import { AppButton } from "@/components/app-button";
import { useState } from "react";
import { StyleSheet, TextInput, View } from "react-native";

type TodoInputProps = {
  onAdd: (title: string) => void;
};

export function TodoInput({ onAdd }: TodoInputProps) {
  const [todoTitle, setTodoTitle] = useState("");

  function addItem() {
    const title = todoTitle.trim();
    if (title.length === 0) {
      return;
    }
    onAdd(title);
    setTodoTitle("");
  }

  return (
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
  );
}

const styles = StyleSheet.create({
  addButton: { alignSelf: "center" },
  todoBoxContainer: { flexDirection: "row", margin: 5, gap: 5 },
  todoBox: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 10,
    padding: 5,
  },
});
