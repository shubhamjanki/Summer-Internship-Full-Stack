import './App.css'
import Header from './components/Header'
import Footer from './components/Footer'
import Todoitem from './components/Todoitem'
import Todo from './components/Todo'
import useTodos from './components/TodoData'

function App() {
  const { todos, setTodos } = useTodos()

  function addTodo(title) {
    const trimmedTitle = title.trim()

    if (!trimmedTitle) return

    const nextId = todos.length > 0 ? todos[todos.length - 1].id + 1 : 1

    setTodos((prevTodos) => [
      ...prevTodos,
      { id: nextId, title: trimmedTitle, completed: false },
    ])
  }

  return (
    <>
      <Header title="My todolist" />
      <Todo addTodo={addTodo} />
      <Todoitem todos={todos} />
      <Footer />
    </>
  )
}

export default App
