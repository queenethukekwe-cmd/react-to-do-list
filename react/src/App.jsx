import { useState } from 'react'
import './App.css'


function App() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] =useState("");

  
const addTask=() =>{
  if(input.trim()==="") return;
  setTasks ([...tasks, 
   {id:Date.now(),
   text:input,
   completed:false}]);
   setInput("");
  };
const toggleTask=(id)=>{
  setTasks(
    tasks.map(task =>
      task.id===id ? {...task, completed: !task.completed} : task
  )
  );
}; 
  const deleteTask =(id) => {
    setTasks(tasks.filter(task => task.id !==id));
  };
  return (
    <div className='todo-container'>
      <h1>TO-DO LIST</h1>
      <div className='input-section'>
        <input
         type='text'
         value={input}
         onChange={(e) => setInput(e.target.value)}
          placeholder='enter new task...'/>
          <button onClick={addTask}>Add</button>
      </div>
      <ul>
        {tasks.map((task)=>(
          <li key={task.id} className={task.completed ?'completed':""}>
          <span onClick = {() => toggleTask(task.id)}>{task.text}</span>
          <button className='delete' onClick={() => deleteTask(task.id)}>delete</button>
          </li>
   ))}
      </ul>
    </div>
  );
  
}

export default App;
