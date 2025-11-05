import React, { useState,useEffect } from 'react'
import Navbar from './components/Navbar'
import { v4 as uuidv4 } from 'uuid';
import { FaEdit } from "react-icons/fa";
import { MdDeleteForever } from "react-icons/md";





function App() {
  const [todo,setTodo]=useState('');
  const [todos, setTodos] = useState([]);
  const [showfinshed, setShowfinshed] = useState(true)

  useEffect(()=>{
    let todoString=localStorage.getItem("todos");
    if(todoString){
   let todos= JSON.parse(localStorage.getItem("todos"))
   setTodos(todos)
    }
  },[])

const saveToLS=() => { 
  localStorage.setItem("todos",JSON.stringify(todos));
  // its only working `handleCheckBox` .
 }

const toggleFinished=(e) => { 
  setShowfinshed(!showfinshed)
 }

const handleEdit = (e,id) => {
 let t= todos.filter(i=>i.id === id)
  setTodo(t[0].todo)

   let newTodos=todos.filter(item=>{
   return  item.id !== id;
 });
  setTodos(newTodos);
//  saveToLS(); // is not needed here.
}

const handleDelete = (e,id) => {

 let newTodos=todos.filter(item=>{
   return  item.id !== id;
 });
  setTodos(newTodos);
    localStorage.setItem("todos",JSON.stringify(newTodos))
    // saveToLS(); // is not working here.
  }
  
  
  const handleAdd = () => {
    const todoitem=[...todos,{id:uuidv4(),todo,isCompleted:false}]
    setTodos(todoitem);
    setTodo("")  
    localStorage.setItem("todos",JSON.stringify(todoitem));
  // saveToLS(); // is not working here.
}

const handleChange=(e)=>{
  e.preventDefault();
  setTodo(e.target.value)
}

const handleCheckBox = (e) => {
 let id = e.target.name;
 let index= todos.findIndex(item=>{
  return item.id === id;
 })
 let newTodos=[...todos];
  newTodos[index].isCompleted = !newTodos[index].isCompleted;
  setTodos(newTodos);
  saveToLS();
}


  return (
    <>
      <Navbar />
      <div className='container max-w-3xl mx-auto my-8 rounded-xl p-8 bg-gradient-to-r from-violet-50 to-purple-50 shadow-lg'>
        <div className='addTodo mb-8'>
          <h2 className='text-2xl font-bold text-violet-800 mb-4'>Add a Todo</h2>
          <div className='flex gap-4'>
            <input 
              type="text" onChange={handleChange} value={todo}
              className='flex-1 px-4 py-2 rounded-lg border border-violet-200 focus:outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-200 transition-all'
              placeholder='Enter your todo here...'
            />
            <button onClick={handleAdd} disabled={todo.length<=3}
             className='px-6 py-2 disabled:bg-violet-500 bg-violet-600 text-white rounded-lg hover:bg-violet-700 active:bg-violet-800 transition-colors font-semibold shadow-md hover:shadow-lg'>Add</button>
          </div>
        </div>
        <input type="checkbox" onChange={toggleFinished} checked={showfinshed} /> show finished
        <h2 className='text-2xl font-bold text-violet-800 mb-4'>Todo List</h2>
        <div className='todos space-y-4'>
          <div className='todo bg-white p-4 rounded-lg shadow-sm border border-violet-100 hover:shadow-md transition-shadow'>
            {todos.length === 0 && <p className='text-violet-600'>No todos available. Please add some todos.</p>}
            {todos.map((item=>{
              return ( showfinshed || !item.isCompleted) && (
            <div className='flex items-center justify-between' key={item.id}>
              <input onChange={handleCheckBox} type="checkbox" value={item.isCompleted} name={item.id} />
            <p className={item.isCompleted ? "line-through":"none"}>{item.todo}</p>
            <div className='flex space-x-2 py-3'>
              <button onClick={(e) => handleEdit(e,item.id)}
              className='px-4 py-2 bg-violet-600 text-white rounded-lg hover:bg-violet-700 active:bg-violet-800 transition-colors font-semibold shadow-md hover:shadow-lg'>
                <FaEdit /></button>
              <button onClick={(e)=>{handleDelete(e,item.id)}}
              className='px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 active:bg-red-800 transition-colors font-semibold shadow-md hover:shadow-lg'>
                <MdDeleteForever /> </button>
              </div>
            </div>
              )
            }))}

          </div>
        </div>
      </div>
    </>
  )
}

export default App

