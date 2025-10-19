import type { JSX } from "react"

import type { TodoType } from "../types"
import { useAppDispatch } from "../app/hooks"
import { editTodo } from "../features/todos"

export const TodoModal = ({
  todo,
  onClose,
}: {
  todo: TodoType
  onClose: () => void
}): JSX.Element | null => {
  const dispatch = useAppDispatch()

  const handleCloseModal = () => {
    onClose()
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.target as HTMLFormElement
    const input = form.elements.namedItem("editTodoTitle") as HTMLInputElement
    const checked = (
      form.elements.namedItem("editTodoCompleted") as HTMLInputElement
    ).checked

    const newTitle = input.value.trim()
    if (newTitle) {
      dispatch(editTodo({ id: todo.id, title: newTitle, completed: checked }))
      handleCloseModal()
    }
  }

  return (
    <div
      className="fixed inset-0 bg-opacity-50 flex items-center justify-center z-50 bg-[rgba(0,0,0,0.45)]"
      onClick={handleCloseModal}
    >
      <div
        className="bg-white p-6 rounded-2xl shadow-lg w-[400px] relative"
        onClick={e => {
          e.stopPropagation()
        }}
      >
        <button
          onClick={handleCloseModal}
          className="absolute top-2 right-3 text-gray-600 hover:text-black text-lg"
        >
          ✕
        </button>
        <h2>Edit Todo</h2>
        <form
          onSubmit={e => {
            handleSubmit(e)
          }}
        >
          <input
            type="text"
            name="editTodoTitle"
            defaultValue={todo.title}
            className="border-1 p-2 w-80"
          />
          <div className="m-2">
            <label className="m-2">
              <input
                type="checkbox"
                name="editTodoCompleted"
                defaultChecked={todo.completed}
                className="m-1"
              />
              Completed
            </label>
          </div>
          <div className="flex justify-center">
            <button
              type="submit"
              className="bg-[#22c40d] text-white hover:bg-[#057d1f] rounded-md m-1 p-1 disabled:opacity-50 w-18 sm:w-20 md:w-24 lg:w-26 xl:w-32"
            >
              Save
            </button>
            <button
              type="reset"
              onClick={handleCloseModal}
              className="bg-[#de2e1b] text-white hover:bg-[#8f1306] border-1 border-[#e74c3c] rounded-md m-1 p-1 disabled:opacity-50 w-18 sm:w-20 md:w-24 lg:w-26 xl:w-32"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
