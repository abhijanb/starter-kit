import { TodoForm } from "../components/TodoForm";
import { TodoList } from "../components/TodoList";
import { TodoFilters } from "../components/TodoFilters";
import { useKeyboardNavigation } from "@/hooks";
import { scrollToTop } from "@/utils/navigate/scroll";

export default function TodoPage() {
  useKeyboardNavigation({
    keys: "ctrl+shift+ArrowUp",
    handler: () => scrollToTop(),
  });

  return (
    <div className="max-w-2xl mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Todo App</h1>
      <div className="flex flex-col gap-4">
        <TodoForm />
        <TodoFilters />
        <TodoList />
      </div>
    </div>
  );
}
