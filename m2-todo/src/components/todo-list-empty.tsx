import { Filter } from "@/types/todo";
import { StyleSheet, Text, View } from "react-native";

type TodoListEmptyProps = { filter?: Filter };

export function TodoListEmpty({ filter }: TodoListEmptyProps) {
  return (
    <View>
      <Text
        style={[styles.listEmpty, filter !== "all" && styles.listEmptyHint]}
      >
        {filter === "all" ? "No todos yet" : "Nothing here"}
      </Text>
      {filter === "all" && (
        <Text style={[styles.listEmpty, styles.listEmptyHint]}>
          Type one below and tap Add
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  listEmpty: { fontSize: 18, alignSelf: "center", opacity: 0.5 },
  listEmptyHint: { fontSize: 14 },
});
