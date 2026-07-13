import React from 'react'

export default function Todoitem({ todos }) {
  return (
    <div>
      <h1>todos</h1>
      <table border="2px solid black">
        <tbody>
          {todos.map((todo) => (
            <tr key={todo.id}>
              <td style={{ border: '3px solid black', padding: '8px' }}>{todo.id}</td>
              <td style={{ border: '3px solid black', padding: '8px' }}>{todo.title}</td>
              <td style={{ border: '3px solid black', padding: '8px' }}>
                {todo.completed ? 'completed' : 'not completed'}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
