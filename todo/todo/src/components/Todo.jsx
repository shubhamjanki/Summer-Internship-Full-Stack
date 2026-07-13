import React, { useState } from 'react'

function Todo({ addTodo }) {
  const [title, setTitle] = useState('')

  function handleSubmit() {
    addTodo(title)
    setTitle('')
  }

  return (
    <div>
      <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} />
      <button onClick={handleSubmit}>Submit</button>
    </div>
  )
}

export default Todo