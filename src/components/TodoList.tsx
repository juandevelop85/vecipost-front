import React, {useState, useEffect} from 'react'

type Todo = {
  id: string
  title: string
  completed: boolean
}

// Simple in-memory mock API
const api = {
  fetchTodos: () => {
    return new Promise<Todo[]>(resolve => {
      setTimeout(()=> resolve([
        {id:'1', title:'Buy milk', completed:false},
        {id:'2', title:'Walk dog', completed:true}
      ]), 300)
    })
  },
  addTodo: (title:string) => {
    return new Promise<Todo>(resolve => {
      setTimeout(()=> resolve({id:Date.now().toString(), title, completed:false}), 200)
    })
  },
  toggleTodo: (id:string) => {
    return new Promise<void>(resolve => setTimeout(resolve,100))
  }
}

export default function TodoList(){
  const [todos, setTodos] = useState<Todo[]>([])
  const [loading, setLoading] = useState(true)
  const [newTitle, setNewTitle] = useState('')

  useEffect(()=>{
    api.fetchTodos().then(data=>{
      setTodos(data)
      setLoading(false)
    })
  },[])

  const add = async ()=>{
    if(!newTitle.trim()) return
    const created = await api.addTodo(newTitle.trim())
    setTodos(prev=>[created, ...prev])
    setNewTitle('')
  }

  const toggle = async (id:string)=>{
    setTodos(prev=> prev.map(t=> t.id===id? {...t, completed:!t.completed}: t))
    await api.toggleTodo(id)
  }

  if(loading) return <div>Loading...</div>

  return (
    <div>
      <div style={{marginBottom:12}}>
        <input value={newTitle} onChange={e=>setNewTitle(e.target.value)} placeholder="New todo" />
        <button onClick={add} style={{marginLeft:8}}>Add</button>
      </div>
      <ul>
        {todos.map(t=> (
          <li key={t.id}>
            <label style={{textDecoration: t.completed? 'line-through' : 'none'}}>
              <input type="checkbox" checked={t.completed} onChange={()=>toggle(t.id)} /> {t.title}
            </label>
          </li>
        ))}
      </ul>
    </div>
  )
}
