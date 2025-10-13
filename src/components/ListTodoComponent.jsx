import React, { useEffect, useState } from 'react'
import { getAllToDos ,deleteTodo,updateTodo,markComplete,markIncomplete} from '../services/TodoServices'
import { useNavigate } from 'react-router-dom'
const ListTodoComponent = () => {
    const dummyData = [
        // {
        //     "id": 1,
        //     "title": "Java",
        //     "description": "Learn Java",
        //     "completed": true,

        // },
        // {
        //     "id": 2,
        //     "title": "Java",
        //     "description": "Learn Java",
        //     "completed": true,

        // },
        // {
        //     "id": 3,
        //     "title": "Java",
        //     "description": "Learn Java",
        //     "completed": false,

        // }
    ]

    const [todos, setTodo] = useState(dummyData)
    useEffect(() => {
        listTodos();
    }, [])

    function listTodos() {

        getAllToDos().then((response) => {
            setTodo(response.data);
        }).catch(erroe => {
            console.error(erroe)
        })
    }

    let navigate = useNavigate()

    function addtodo(){
        navigate('/add-todo')
    }

    function updateTodo(e,id){
        e.preventDefault()
        console.log(id)
        navigate(`/update-todo/${id}`)
    }

    function removeTodo(e,id){
        e.preventDefault()
        deleteTodo(id).then((response)=>{
            console.log(response.data)
            listTodos()
        }).catch((e)=>{console.error(e)})

    }

    function makeComplete(e,id){
        e.preventDefault()
        markComplete(id).then((response)=>{
            console.log(response.data)
            listTodos()
        }).catch((e)=>{console.error(e)})


    }
    function makeIncomplete(e,id){
         markIncomplete(id).then((response)=>{
            console.log(response.data)
            listTodos()
         }).catch((e)=>{console.error(e)})
    }
    return (
        <div className='container'>
            <h2 className='text-center'>List of Todo</h2>
            <button className='btn btn-primary mb-2' onClick={addtodo}>Add Todo</button>
            <div>
                <table className='table table-bordered table-striped'>
                    <thead>
                        <tr>
                            <th>Title</th>
                            <th>Description</th>
                            <th>Completed</th>
                            <th>Action</th>
                        </tr>

                    </thead>
                    <tbody>
                        {
                            todos.map(todo =>
                                <tr key={todo.id}>
                                    <td>{todo.title}</td>
                                    <td>{todo.description}</td>
                                    <td>{todo.completed ? "Yes" : "False"}</td>
                                    <td>
                                        <button className='btn btn-info' onClick={(e)=>updateTodo(e,todo.id)}>Update</button>
                                        <button className='btn btn-danger' onClick={(e)=>removeTodo(e,todo.id)}>Delete</button>
                                        <button className='btn btn-success' onClick={(e)=>makeComplete(e,todo.id)}>Complete</button>
                                        <button className='btn btn-info' onClick={(e)=>makeIncomplete(e,todo.id)}>In-Complete</button>
                                    </td>
                                </tr>
                            )
                        }

                    </tbody>
                </table>
            </div>

        </div>

    )
}

export default ListTodoComponent