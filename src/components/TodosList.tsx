import { useEffect, useMemo, useState } from "react"
import type { JSX } from "react"

import { fetchTodos } from "../features/todos/actions"
import { TodoModal } from "./TodoModal"
import type { TodoType } from "../types"
import type { RootState } from "../app/store"
import { useAppDispatch, useAppSelector } from "../app/hooks"
import { TodoItem } from "./TodoItem"
import { AddTodo } from "./AddTodo"

export const TodosList = (): JSX.Element | null => {
  const [page, setPage] = useState<number>(1)
  const [editingTodo, setEditingTodo] = useState<TodoType | null>(null)
  console.log("Editing: ", editingTodo)

  const dispatch = useAppDispatch()
  const todos = useAppSelector(
    (state: RootState) => state.todos.data as TodoType[] | undefined,
  )
  const totalPages: number = useAppSelector(
    (state: RootState) => state.todos.totalPages ?? 1,
  )
  const loading = useAppSelector((state: RootState) => state.todos.loading)
  const error = useAppSelector((state: RootState) => state.todos.error)

  const maxVisible = 5
  const visiblePages = useMemo(() => {
    if (!totalPages) return [1]
    let start = Math.max(1, page - Math.floor(maxVisible / 2))
    let end = start + maxVisible - 1
    if (end > totalPages) {
      end = totalPages
      start = Math.max(1, end - maxVisible + 1)
    }
    return Array.from({ length: end - start + 1 }, (_, i) => start + i)
  }, [page, totalPages])
  useEffect(() => {
    async function fetchData() {
      await dispatch(fetchTodos(page))
    }
    void fetchData()
  }, [dispatch, page])

  useEffect(() => {
    if (editingTodo) {
      document.body.classList.add("no-scroll")
    } else {
      document.body.classList.remove("no-scroll")
    }
    return () => {
      document.body.classList.remove("no-scroll")
    }
  }, [editingTodo])

  if (error) {
    return (
      <div>
        <h1>There was an error!!!</h1>
      </div>
    )
  }

  if (loading && !todos) {
    return (
      <div>
        <h1>Loading...</h1>
      </div>
    )
  }

  if (todos) {
    return (
      <div>
        <div className="flex justify-between items-start mb-8">
          <h1 className="text-4xl font-bold text-[#333]">Todos</h1>
        </div>
        <AddTodo />
        <div className="flex flex-col gap-3">
          {todos.map(todo => (
            <TodoItem key={todo.id} todo={todo} onEdit={setEditingTodo} />
          ))}
        </div>
        <div className="flex justify-center items-center m-4 p-4">
          <button
            type="button"
            onClick={() => {
              setPage(prev => Math.max(1, prev - 1))
            }}
            disabled={page === 1 || loading}
            className={`bg-amber-400 border-1 border-amber-600 rounded-4xl m-1 p-1 ${page === 1 ? "" : "hover:bg-amber-500"} disabled:opacity-50 w-13 md:w-20 lg:w-26 xl:w-26 2xl:w-26 cursor-pointer`}
          >
            Prev
          </button>
          {!visiblePages.includes(1) && (
            <>
              <button
                onClick={() => {
                  setPage(1)
                }}
                className={`px-3 py-1 w-20 sm:w-13 md:w-20 lg:w-26 xl:w-16 2xl:w-18 rounded-4xl ${page === 1 ? "bg-neutral-400 hover:bg-neutral-500 text-black shadow-md" : "bg-neutral-50 hover:bg-neutral-500 text-black shadow-md"} cursor-pointer`}
              >
                1
              </button>
              {visiblePages[0] > 2 && <span className="px-1">…</span>}
            </>
          )}
          {visiblePages.map(el => (
            <button
              key={el}
              type="button"
              disabled={el === page || loading}
              onClick={() => {
                setPage(el)
              }}
              className={`px-3 py-1 m-0.5 w-10 sm:w-13 md:w-16 lg:w-20 xl:w-16 2xl:w-18 rounded-4xl ${el === page ? "bg-neutral-400 hover:bg-neutral-500 text-black shadow-md" : "bg-neutral-50 hover:bg-neutral-500 text-black shadow-md"} cursor-pointer`}
            >
              {el}
            </button>
          ))}
          {!visiblePages.includes(totalPages) && totalPages > 1 && (
            <>
              {visiblePages[visiblePages.length - 1] < totalPages - 1 && (
                <span className="px-1">…</span>
              )}
              <button
                onClick={() => {
                  setPage(totalPages)
                }}
                className={`px-3 py-1 w-10 sm:w-13 md:w-20 lg:w-26 xl:w-16 2xl:w-18 rounded-4xl ${page === totalPages ? "bg-neutral-400 hover:bg-neutral-500 text-black shadow-md" : "bg-neutral-50 hover:bg-neutral-500 text-black shadow-md"} cursor-pointer`}
              >
                {totalPages}
              </button>
            </>
          )}
          <button
            type="button"
            onClick={() => {
              setPage(prev => Math.min(totalPages, prev + 1))
            }}
            disabled={page === totalPages || loading}
            className={`bg-amber-400 border-1 border-amber-600 rounded-4xl m-1 p-1 ${page === totalPages ? "" : "hover:bg-amber-500"} disabled:opacity-50 w-13 md:w-20 lg:w-26 xl:w-26 2xl:w-26 cursor-pointer`}
          >
            Next
          </button>
        </div>
        {editingTodo && (
          <TodoModal
            todo={editingTodo}
            onClose={() => {
              setEditingTodo(null)
            }}
          />
        )}
      </div>
    )
  }
  return null
}
