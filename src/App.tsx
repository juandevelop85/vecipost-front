import React from 'react'
import TodoList from './components/TodoList'

export default function App(){
  return (
    <div style={{fontFamily:'sans-serif', padding:20}}>
      <h1>Todo App</h1>
      <TodoList />
    </div>
  )
}
