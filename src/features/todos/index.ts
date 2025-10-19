import { createSlice } from "@reduxjs/toolkit"
import type { PayloadAction } from "@reduxjs/toolkit"
import { fetchTodos } from "./actions"

type Todo = {
  id: string | number
  [key: string]: unknown
}

type TodosState = {
  data: Todo[]
  totalPages: number | null
  loading: boolean
  error: string | null
}

const initialState: TodosState = {
  data: [],
  totalPages: 1,
  loading: false,
  error: null,
}

export const todosSlice = createSlice({
  name: "todos",
  initialState,
  reducers: {
    addTodo: (state, action: PayloadAction<Todo>) => {
      state.data = [action.payload, ...state.data]
    },
    editTodo: (state, action: PayloadAction<Todo>) => {
      state.data = state.data.map(el =>
        el.id === action.payload.id ? action.payload : el,
      )
    },
    deleteTodo: (state, action: PayloadAction<string | number>) => {
      state.data = state.data.filter(el => el.id !== action.payload)
    },
  },
  extraReducers: builder => {
    builder
      .addCase(fetchTodos.pending, state => {
        state.loading = true
        state.error = null
      })
      .addCase(
        fetchTodos.fulfilled,
        (state, action: PayloadAction<{ data: Todo[]; total: number }>) => {
          state.loading = false
          state.data = action.payload.data
          state.totalPages = action.payload.total
        },
      )
      .addCase(fetchTodos.rejected, (state, action) => {
        state.loading = false
        state.error = action.error.message ?? "Failed to fetch todos"
      })
  },
})

export const { addTodo, editTodo, deleteTodo } = todosSlice.actions

export default todosSlice.reducer
