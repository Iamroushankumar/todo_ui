import React, { useEffect, useState } from 'react'
import { getAllToDos } from '../services/TodoServices'
import { useNavigate } from 'react-router-dom'
const ListTodoComponent = () => {
    const dummyData = [
        {
            "id": 1,
            "title": "Java",
            "description": "Learn Java",
            "completed": true,

        },
        {
            "id": 2,
            "title": "Java",
            "description": "Learn Java",
            "completed": true,

        },
        {
            "id": 3,
            "title": "Java",
            "description": "Learn Java",
            "completed": false,

        }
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
                        </tr>

                    </thead>
                    <tbody>
                        {
                            todos.map(todo =>
                                <tr key={todo.id}>
                                    <td>{todo.title}</td>
                                    <td>{todo.description}</td>
                                    <td>{todo.completed ? "Yes" : "False"}</td>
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