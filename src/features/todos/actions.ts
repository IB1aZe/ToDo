import { createAsyncThunk } from "@reduxjs/toolkit"
import type { TodoType } from "../../types"

export const fetchTodos = createAsyncThunk<
  { data: TodoType[]; total: number },
  number,
  { rejectValue: string }
>("todos/fetchTodos", async (page: number, thunkAPI) => {
  try {
    const res = await fetch(
      `https://jsonplaceholder.typicode.com/todos?_page=${String(page)}&_limit=10`,
    )
    console.log("Res: ", res)

    const total = res.headers.get("X-Total-Count")
    const dataJson = (await res.json()) as unknown
    const data: TodoType[] = Array.isArray(dataJson)
      ? (dataJson as TodoType[])
      : []

    return {
      data,
      total: total ? Math.ceil(Number(total) / 10) : 1,
    }
  } catch (e) {
    console.log("Error fetch: ", e)

    return thunkAPI.rejectWithValue("Failure")
  }
})
