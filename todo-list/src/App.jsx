import { useState } from 'react'
import './App.css'

function App() {
  const [todo, setTodo] = useState([]);
  const [text,setText] = useState("");

  const [isEdit, setEdit] = useState(false);
  const [editIndex, setEditIndex] = useState('');

  const handleClick=()=>{
    if(isEdit){
      const temp=[...todo];
      temp[editIndex] = text;
      setTodo(temp);
      setEdit(false);
    }else
    setTodo([...todo,text]);
    setText("");
  }


  const singleClear=(i)=>{
    setTodo(todo.filter(cur=>cur !== todo[i]));
  }

  const handleEdit=(i)=>{
    setEdit(true);
    setEditIndex(i);
    setText(todo[i]);
  }

  return (
    <>
     <h1>Todo List</h1>
     <div className='input-container'>
     <input type="text" value={text} placeholder='Enter Your Todo' className='input' onChange={e=>setText(e.target.value)}/>
     <button onClick={handleClick}> Add </button>
     <button onClick={()=>setTodo([])} style={{backgroundColor:'#ef605dff'}}>Clear</button>
     </div>
     <ul>
      {todo.map((cur,i)=>(
      <div className='list-item-container'>
        <li key={i}>{cur}<button onClick={e=>singleClear(i)}>clear</button><button style={{backgroundColor:'lightgreen'}} onClick={e=>handleEdit(i)}>Edit</button>
        </li>
        </div>
      ))}
     </ul>
    </>
  )
}

export default App
