import { useState } from 'react'

import './App.css'

function App() {
  const [list, setList] = useState([])
  const [task, setTask] = useState("")

  function addInfo() {
    setList([...list, {text: task, done: false}])
    setTask('')
  }

  function toggleDone(indexToToggle) {
  setList(
    list.map((item, index) =>
      index === indexToToggle ? { ...item, done: !item.done } : item
    )
  )
}

function deleteTask(indexToDelete) {
  setList(list.filter((item, index) => index !== indexToDelete))
}



  return (
    <div className='toDo'>
      <h1>To Do List</h1>
      <input
        className="listInfo"
        placeholder="Add to the list"
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />
      <button onClick={addInfo}>Add</button>
      <ul>
        {list.map((item, index) => (
          <li
            key={index}
            onClick={() => toggleDone(index)}
            style={{ textDecoration: item.done ? 'line-through red' : 'none',}}
          >
            {item.text}
            <button
            onClick={(e) => {
            e.stopPropagation()
            deleteTask(index)
            }}
>
  Delete
</button>

          </li>
        ))}
        
      </ul>

      
    </div>
  )
}

export default App
