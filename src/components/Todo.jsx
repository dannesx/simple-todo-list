import { useState } from "react"

function Todo({ task }) {
  const [checked, setChecked] = useState(false)

  function handleChange() {
    setChecked(!checked)
  }

  return (
    <div className="flex items-center gap-2">
      <input
        type="checkbox"
        className="checkbox checkbox-primary"
        onChange={handleChange}
      />

      <span
        className="data-[checked=true]:line-through data-[checked=true]:opacity-50"
        data-checked={checked}
      >
        {task}
      </span>
    </div>
  )
}
export default Todo
