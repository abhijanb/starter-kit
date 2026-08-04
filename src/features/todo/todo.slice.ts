import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

interface TodoState {
  filter: "all" | "active" | "completed";
  editingId: string | null;
}

const initialState: TodoState = {
  filter: "all",
  editingId: null,
};

const todoSlice = createSlice({
  name: "todo",
  initialState,
  reducers: {
    setFilter: (state, action: PayloadAction<TodoState["filter"]>) => {
      state.filter = action.payload;
    },
    setEditingId: (state, action: PayloadAction<string | null>) => {
      state.editingId = action.payload;
    },
  },
});

export const { setFilter, setEditingId } = todoSlice.actions;
export const todoReducer = todoSlice.reducer;
