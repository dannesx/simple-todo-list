import { useState } from "react"

function Input({ addTask }) {
  const [text, setText] = useState("")

  function handleChange(event) {
    setText(event.target.value)
  }

  function handleClick() {
    addTask(text)
  }

  return (
    <div className="space-x-2">
      <input
        type="text"
        className="input focus:input-primary"
        onChange={handleChange}
        value={text}
      />

      <button className="btn btn-primary" onClick={handleClick}>
        Enviar
      </button>
    </div>
  )
}
export default Input
