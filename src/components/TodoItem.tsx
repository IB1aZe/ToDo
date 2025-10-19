import { useAppDispatch } from "../app/hooks"
import { deleteTodo, editTodo } from "../features/todos"
import type { TodoType } from "../types"

export const TodoItem = ({
  todo,
  onEdit,
}: {
  todo: TodoType
  onEdit: (todo: TodoType) => void
}) => {
  const dispatch = useAppDispatch()

  const handleChangeCheckbox = () => {
    dispatch(
      editTodo({
        id: todo.id,
        title: todo.title,
        completed: !todo.completed,
      }),
    )
  }

  const handleOpenEdit = () => {
    onEdit(todo)
  }

  const handleClickBtnDelete = (
    e: React.MouseEvent<HTMLButtonElement>,
    todo: TodoType,
  ) => {
    e.preventDefault()
    dispatch(deleteTodo(todo.id))
  }

  return (
    <>
      <div className="bg-white rounded-xl p-5 shadow-md flex items-center gap-4 transition-all duration-200 ease-in-out hover:shadow-lg">
        {/* <label>
          <input
            type="checkbox"
            name="checkbox-complete"
            className="w-5 h-5 rounded-[50%] border-2 border-solid border-[#ddd] shrink-0 cursor-pointer appearance-none bg-white relative transition-all duration-200 ease-in-out hover:border-[#999] checked:bg-[#27ae60] checked:border-[#27ea60] peer-checked:after:content-[`✓`] peer-checked:after:absolute peer-checked:after:top-[50%] peer-checked:after:left-[50%] peer-checked:after:transform-[-translate-y-2/4, -translate-x-2/4] peer-checked:after:text-white peer-checked:after:text-sm peer-checked:after:font-bold"
            checked={todo.completed}
            onChange={handleChangeCheckbox}
          ></input>
        </label> */}

        <label className="relative inline-flex items-center">
          <input
            type="checkbox"
            name="checkbox-complete"
            className="
      w-[22px] h-[22px] rounded-full border-2 border-[#ddd] cursor-pointer appearance-none bg-white relative
      transition-all duration-200 ease-in-out hover:border-[#999]
      checked:bg-[#27ae60] checked:border-[#27ae60]
      checked:after:content-['✓']
      checked:after:absolute
      checked:after:top-2/5 checked:after:left-2/4
      checked:after:-translate-x-2/4 checked:after:-translate-y-2/4
      checked:after:text-white checked:after:text-sm checked:after:font-bold
    "
            checked={todo.completed}
            onChange={handleChangeCheckbox}
          />
        </label>
        <div className="flex flex-1 flex-col gap-1">
          <h3 className="font-semibold text-lg text-[#333] m-0">
            {todo.title}
          </h3>
          <p className="text-sm text-[#666] m-0">
            {todo.completed ? "Completed" : "Not Completed"}
          </p>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => {
              handleOpenEdit()
            }}
            className="pt-2 pb-2 pl-4 pr-4 border-none rounded-md text-sm font-medium cursor-pointer transition-all ease-linear bg-[#3498db] text-white hover:bg-[#2980b9]"
          >
            Edit
          </button>
          <button
            type="button"
            onClick={e => {
              handleClickBtnDelete(e, todo)
            }}
            className="pt-2 pb-2 pl-4 pr-4 border-none rounded-md text-sm font-medium cursor-pointer transition-all ease-linear bg-[#e74c3c] text-white hover:bg-[#c0392b]"
          >
            Delete
          </button>
        </div>
      </div>
    </>
  )
}
