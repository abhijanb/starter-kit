import { Check, Trash2, Pencil } from "lucide-react";
import type { Todo } from "../types/todo.types";
import { useTodoItem } from "../hooks";

interface TodoItemProps {
  todo: Todo;
}

export function TodoItem({ todo }: TodoItemProps) {
  const {
    isEditing,
    editValue,
    setEditValue,
    handleToggle,
    handleSave,
    handleDelete,
    startEditing,
    cancelEditing,
  } = useTodoItem(todo);

  return (
    <div className="flex items-center gap-2 p-2 border rounded-md group">
      <button
        onClick={handleToggle}
        className={`w-5 h-5 rounded border flex items-center justify-center ${
          todo.completed
            ? "bg-primary text-primary-foreground"
            : "border-muted-foreground"
        }`}
      >
        {todo.completed && <Check className="w-3 h-3" />}
      </button>

      {isEditing ? (
        <input
          value={editValue}
          onChange={(e) => setEditValue(e.target.value)}
          onBlur={handleSave}
          onKeyDown={(e) => {
            if (e.key === "Enter") handleSave();
            if (e.key === "Escape") cancelEditing();
          }}
          autoFocus
          className="flex-1 px-2 py-1 border rounded focus:outline-none focus:ring-2 focus:ring-primary"
        />
      ) : (
        <span
          className={`flex-1 ${
            todo.completed ? "line-through text-muted-foreground" : ""
          }`}
        >
          {todo.title}
        </span>
      )}

      <div className="flex gap-1 opacity-0 group-hover:opacity-100">
        <button onClick={startEditing} className="p-1 hover:bg-muted rounded">
          <Pencil className="w-4 h-4" />
        </button>
        <button
          onClick={handleDelete}
          className="p-1 hover:bg-destructive/10 text-destructive rounded"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
