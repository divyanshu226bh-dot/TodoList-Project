import { useState , useEffect} from 'react'
import { FaEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import {v4 as uuidv4} from 'uuid'

import Navbar from './Components/Navbar'

function App() {
  const [todo, settodo] = useState('')
  const [todos, settodos] = useState([])
  const [showFinished, setshowFinished] = useState(false)

  useEffect(() => {
    const  todoString = localStorage.getItem("todos")
    if(todoString){
      settodos(JSON.parse(todoString));
    }
  }, [])
  

  const saveToLS = (updatedTodo)=>{
    localStorage.setItem("todos", JSON.stringify(updatedTodo))
  }

  const toggleFinished = (e) => {
    setshowFinished(!showFinished);
  }
  

  const handleEdit = (e, id)=>{
    let t = todos.filter(item=>item.id === id)
    settodo(t[0].todo);

    let newTodos = todos.filter(item=>{
      return item.id !== id;
    })
    settodos(newTodos);

    saveToLS(newTodos);
  }

  const handleDelete = (e, id)=>{
    let newTodos = todos.filter(item=>{
      return item.id !== id;
    })
    settodos(newTodos);

    saveToLS(newTodos);
  }

  const handleAdd = ()=>{

    let newTodos = [
      ...todos,
      {
        id: uuidv4(),
        todo,
        isCompleted: false
      }
    ];

    settodos(newTodos);
    saveToLS(newTodos);
    settodo("")

  }

  const handleChange = (e)=>{
    settodo(e.target.value)
  }

  const handleCheckbox = (e, id) => {
    let index = todos.findIndex(item=>{
      return item.id == id;
    })

    let newTodos = [...todos];
    newTodos[index].isCompleted = !newTodos[index].isCompleted 
    settodos(newTodos);
    saveToLS(newTodos);

  }
  




  return (
    <>
    <Navbar/>
    <div className="container rounded-none sm:rounded-xl mx-0 my-0 sm:mx-auto sm:my-5  pl-4 py-4 bg-indigo-100 min-h-screen  sm:min-h-[80vh] w-full sm:w-1/2">

    <h1 className='text-center mb-3'><span className='text-3xl font-extrabold text-indigo-800'>MiTodo</span> Manage your all Tasks at one place</h1>



      <div className="addTodo mb-5">

        <h3 className='text-lg font-bold'>Add a Todo</h3>

        <div className='mt-4 flex flex-col  sm:flex-row gap-3 items-center justify-center' >
          
          <input className='bg-white w-3/4 focus:placeholder-transparent rounded-lg pl-2 py-1 placeholder:text-[#0666bb] text-[#4772ff] ' onChange={handleChange} value={todo} placeholder='Enter the Task' type="text" />

          <button onClick={handleAdd} disabled ={todo.length<=2} className="btn t w-3/4 sm:w-max" >Save</button>

        </div>

      </div>
      



      <input type="checkbox" onChange={toggleFinished} checked={showFinished} /> Show Finished

      <h3 className='text-lg font-bold'>Your Todos</h3>



      <div className="todos">
        {todos.length === 0 && <div className='mx-4' >No Todos to Display.</div>}

        {todos.map(item =>{


          return (showFinished || !item.isCompleted) && <div key={item.id} className="todo flex w-3/4 justify-between mt-2">

            
            <div className='flex gap-2 items-center'>
              <input name={item.id} onChange={(e)=>{handleCheckbox(e, item.id)}} type="checkbox" checked={item.isCompleted} id="" />

              <div className= {item.isCompleted?"line-through":""}>{item.todo}</div>
            </div>


              <div className="buttons flex h-full ">

                <button onClick={(e)=>{handleEdit(e, item.id)}} className='btn t'><FaEdit /></button>

                <button onClick={(e)=>{handleDelete(e, item.id)}} className='btn t'><MdDelete /></button>
              </div>



            </div>
        })}
      </div>



    
    </div>
    </>
  )
}

export default App
