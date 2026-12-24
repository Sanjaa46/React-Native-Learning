import { Filter, Todo } from "@/types/todo";

export function getVisibleTodos(todos: Todo[], filter: Filter = "all") {
  if (filter === "active") {
    return todos.filter((todo) => !todo.done);
  } else if (filter === "done") {
    return todos.filter((todo) => todo.done);
  } else {
    return todos;
  }
}
