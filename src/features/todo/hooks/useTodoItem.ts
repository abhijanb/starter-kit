import { useState, useCallback } from "react";
import { useUpdateTodoMutation, useDeleteTodoMutation } from "../todo.api";
import { useAppDispatch, useAppSelector } from "@/app/hooks";
import { setEditingId } from "../todo.slice";
import type { Todo } from "../types/todo.types";
import { toast } from "sonner";

export function useTodoItem(todo: Todo) {
  const [updateTodo] = useUpdateTodoMutation();
  const [deleteTodo] = useDeleteTodoMutation();
  const dispatch = useAppDispatch();
  const editingId = useAppSelector((s) => s.todo.editingId);
  const [editValue, setEditValue] = useState(todo.title);

  const isEditing = editingId === todo.id;

  const handleToggle = useCallback(async () => {
    try {
      await updateTodo({ id: todo.id, completed: !todo.completed }).unwrap();
    } catch {
      toast.error("Failed to update todo");
    }
  }, [todo.id, todo.completed, updateTodo]);

  const handleSave = useCallback(async () => {
    if (!editValue.trim()) return;
    try {
      await updateTodo({ id: todo.id, title: editValue }).unwrap();
      dispatch(setEditingId(null));
    } catch {
      toast.error("Failed to update todo");
    }
  }, [todo.id, editValue, updateTodo, dispatch]);

  const handleDelete = useCallback(async () => {
    try {
      await deleteTodo(todo.id).unwrap();
      toast.success("Todo deleted");
    } catch {
      toast.error("Failed to delete todo");
    }
  }, [todo.id, deleteTodo]);

  const startEditing = useCallback(() => {
    setEditValue(todo.title);
    dispatch(setEditingId(todo.id));
  }, [todo.title, todo.id, dispatch]);

  const cancelEditing = useCallback(() => {
    dispatch(setEditingId(null));
  }, [dispatch]);

  return {
    isEditing,
    editValue,
    setEditValue,
    handleToggle,
    handleSave,
    handleDelete,
    startEditing,
    cancelEditing,
  };
}
