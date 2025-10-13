import React from 'react'
import { useState ,useEffect} from 'react'
import { useNavigate } from 'react-router-dom'
import { useParams } from 'react-router-dom'
import { saveTodo,getTodo } from '../services/TodoServices'
import { updateTodo } from '../services/TodoServices'
const AddTodoComponent = () => {

  const [title,setTitle] = useState(' ')
  const [description,setDescription] = useState('')
  const [completed,setCompleted] = useState(false)
const {id} = useParams()
const navigate = useNavigate()
  function pagetitle(){
    if(id){
      return <h2>Update Todo</h2>
    }else{
      return <h2>Add Todo</h2>
    }
  }
  function saveOrUpdate(e){
    e.preventDefault()
    const todo = {title,description,completed}
    if(id){
      updateTodo(id,todo).then((response)=>{
        console.log(response.data)
        navigate('/todos')
      }).catch((e)=>{console.error(e)})

    }else{
    saveTodo(todo).then(response=>{
      console.log(response.data)
      navigate('/todos')
    }).catch((error)=>{
      console.error(error)
    })

    }


  }

  useEffect (()=>{
    if(id){
      getTodo(id).then((response)=>{
        setTitle(response.data.title)
        setDescription(response.data.description)
        setCompleted(response.data.completed)
      }).catch(error =>{
        console.error(error)
      })
    }
  },[id])

  return (
    <div className='container'>
      <br></br> 
      {pagetitle()}
      <div className='form-group mb-2'>
        <label className='form-label'>Title</label>
        <input className='form-control' name='title' value={title} onChange={(e)=>setTitle(e.target.value)} placeholder='Enter Title'/>
    
      </div>
      <div>
        <label className='form-label'>Description</label>
        <input className='form-control' value={description} name='title' onChange={(e)=>setDescription(e.target.value)} placeholder='Enter Description'/>
      </div>
      <div>
        <label className='form-label'>Completed</label>
        <select className='form-control' value={completed} onChange={(e)=>setCompleted(e.target.value)}>
          <option value={false}>No</option>
          <option value={true}>Yes</option>
        </select>
      </div>
      <button className='btn btn-success mt-2' onClick={(e)=>saveOrUpdate(e)} >Submit</button>
    </div>
  
  )
}

export default AddTodoComponent