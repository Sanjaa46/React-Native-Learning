export type Todo = { id: number; title: string; done: boolean };

export type Filter = "all" | "active" | "done";

export const filters: Filter[] = ["all", "active", "done"];
