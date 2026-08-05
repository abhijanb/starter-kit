import { useState } from "react";
import { useGetTodosQuery } from "../api";
import { TodoItem } from "./TodoItem";
import { Pagination } from "@/components/common/Pagination";
import { Loader2 } from "lucide-react";

export function TodoList() {
  const [page, setPage] = useState(1);
  const pageSize = 10;

  const { data, isLoading } = useGetTodosQuery({ page, pageSize });

  if (isLoading) {
    return (
      <div className="flex justify-center p-8">
        <Loader2 className="w-6 h-6 animate-spin" />
      </div>
    );
  }

  if (!data?.data.length) {
    return (
      <p className="text-center text-muted-foreground p-8">
        No todos yet. Add one above!
      </p>
    );
  }

  return (
    <div className="flex flex-col gap-2">
      {data.data.map((todo) => (
        <TodoItem key={todo.id} todo={todo} />
      ))}

      <Pagination
        page={data.page}
        totalPages={data.totalPages}
        hasNext={data.page < data.totalPages}
        hasPrev={data.page > 1}
        onPageChange={setPage}
      />
    </div>
  );
}
