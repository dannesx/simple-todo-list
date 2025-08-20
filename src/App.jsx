import { useState } from "react"
import Input from "./components/Input"
import Todo from "./components/Todo"

function App() {
  const [tasks, setTasks] = useState(["Aprender React", "Tirar o lixo", "Fazer o desafio"])

  function addTask(task){
    // SPREAD OPERATOR = para "despejar" o conteúdo do array atual no novo array
    setTasks([...tasks, task])
  }

  return (
    <div className="p-8 space-y-4">
      {/* 1. Seleciona as linhas    2. ALT + ↑    3. ALT + SHIFT + F */}
      <header>
        <h1 className="text-3xl font-bold">To-do List</h1>
        <p className="text-white/50">Adicione suas tarefas aqui!</p>
      </header>

      <Input addTask={addTask} />

      <ul className="space-y-2">
        {tasks.map((task) => <Todo task={task} />)}
      </ul>
    </div>
  )
}
export default App
