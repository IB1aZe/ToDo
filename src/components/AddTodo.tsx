import { useState, type FormEvent, type ChangeEvent } from "react"
import { useAppDispatch } from "../app/hooks"
import { addTodo } from "../features/todos"

export const AddTodo = () => {
  const dispatch = useAppDispatch()
  const [inputValue, setInputValue] = useState<string>("")

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    dispatch(
      addTodo({
        id: Date.now(),
        title: inputValue,
        completed: false,
      }),
    )
    setInputValue("")
  }

  const handleChangeInput = (e: ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value)
  }

  return (
    <div className="m-4">
      <form
        onSubmit={e => {
          handleSubmit(e)
        }}
        className="p-2"
      >
        <input
          type="text"
          name="addTodoTitle"
          placeholder="Enter todo title"
          className="border-1 border-gray-400 rounded-md p-2 w-80"
          value={inputValue}
          onChange={handleChangeInput}
        />
        <button
          type="submit"
          disabled={inputValue.trim().length === 0}
          className="ml-2 bg-[#4a4a4a] text-white border-none rounded-xl pb-3 pt-3 pl-6 pr-6 text-sm font-medium cursor-pointer transition-colors duration-200 ease-in-out hover:bg-[#333] disabled:pointer-events-none"
        >
          Add
        </button>
      </form>
    </div>
  )
}
