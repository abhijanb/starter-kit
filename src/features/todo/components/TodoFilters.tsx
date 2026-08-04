import { useAppDispatch, useAppSelector } from "@/app/hooks";
import { setFilter } from "../todo.slice";
import { cn } from "@/shared/utils/cn";

const filters = ["all", "active", "completed"] as const;

export function TodoFilters() {
  const filter = useAppSelector((s) => s.todo.filter);
  const dispatch = useAppDispatch();

  return (
    <div className="flex gap-1">
      {filters.map((f) => (
        <button
          key={f}
          onClick={() => dispatch(setFilter(f))}
          className={cn(
            "px-3 py-1 rounded-md text-sm capitalize",
            filter === f
              ? "bg-primary text-primary-foreground"
              : "bg-muted hover:bg-muted/80"
          )}
        >
          {f}
        </button>
      ))}
    </div>
  );
}
