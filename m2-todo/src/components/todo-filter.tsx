import { AppButton } from "@/components/app-button";
import { filters } from "@/constants/todo";
import { Filter } from "@/types/todo";
import { StyleSheet, View } from "react-native";

type TodoFilterProps = { filter: Filter; onPress: (filter: Filter) => void };

export function TodoFilter({ filter, onPress }: TodoFilterProps) {
  return (
    <View style={styles.filterContainer}>
      {filters.map((filterName) => (
        <AppButton
          title={filterName.charAt(0).toUpperCase() + filterName.slice(1)}
          key={filterName}
          onPress={() => onPress(filterName)}
          style={filter === filterName && styles.activeFilter}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  filterContainer: {
    flexDirection: "row",
    gap: 10,
    justifyContent: "center",
  },
  activeFilter: {
    backgroundColor: "#000897",
  },
});
