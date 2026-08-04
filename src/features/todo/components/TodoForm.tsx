import { Plus } from "lucide-react";
import { useTodoForm } from "../hooks";

export function TodoForm() {
  const { register, onSubmit, errors, isLoading } = useTodoForm();

  return (
    <form onSubmit={onSubmit} className="flex gap-2">
      <div className="flex-1">
        <input
          {...register("title")}
          placeholder="What needs to be done?"
          className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
        />
        {errors.title && (
          <p className="text-sm text-destructive mt-1">{errors.title.message}</p>
        )}
      </div>
      <button
        type="submit"
        disabled={isLoading}
        className="px-4 py-2 bg-primary text-primary-foreground rounded-md hover:opacity-90 disabled:opacity-50"
      >
        <Plus className="w-4 h-4" />
      </button>
    </form>
  );
}
