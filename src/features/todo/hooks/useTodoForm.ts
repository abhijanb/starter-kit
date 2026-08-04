import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { todoSchema, type TodoFormData } from "../schemas/todo.schema";
import { useAddTodoMutation } from "../todo.api";
import { toast } from "sonner";

export function useTodoForm() {
  const [addTodo, { isLoading }] = useAddTodoMutation();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<TodoFormData>({
    resolver: zodResolver(todoSchema),
  });

  const onSubmit = handleSubmit(async (data) => {
    try {
      await addTodo(data).unwrap();
      reset();
      toast.success("Todo added");
    } catch {
      toast.error("Failed to add todo");
    }
  });

  return {
    register,
    onSubmit,
    errors,
    isLoading,
  };
}
