import { useGetTodosQuery } from "../todo.api";
import { useAppSelector } from "@/app/hooks";
import { TodoItem } from "./TodoItem";
import { Loader2 } from "lucide-react";

export function TodoList() {
  const filter = useAppSelector((s) => s.todo.filter);
  const { data: todos, isLoading } = useGetTodosQuery();

  if (isLoading) {
    return (
      <div className="flex justify-center p-8">
        <Loader2 className="w-6 h-6 animate-spin" />
      </div>
    );
  }

  const filtered = todos?.filter((todo) => {
    if (filter === "active") return !todo.completed;
    if (filter === "completed") return todo.completed;
    return true;
  });

  if (!filtered?.length) {
    return (
      <p className="text-center text-muted-foreground p-8">
        {filter === "all"
          ? "No todos yet. Add one above!"
          : `No ${filter} todos.`}
      </p>
    );
  }

  return (
    <div className="flex flex-col gap-2">
      {filtered.map((todo) => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </div>
  );
}
