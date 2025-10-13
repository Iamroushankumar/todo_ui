import React, { useState } from 'react'

const RegisterComponent = () => {

    const [name,setName] =useState("")
    const [username,setUsername] =useState("")
    const [pass,setPass] = useState("")

    async function handleRegister(e){
        e.preventDefault()

    }
  return (
    <div className='container'>
        <div className='form-group mb-2' >
            <label className='form-label'>Enter Name</label>
            <input className='form-control' placeholder='Enter Full Name' value={name} onChange={setName}></input>
        </div>
        <div className='form-group mb-2'>
            <label className='form-label'>Enter Username</label>
            <input className='form-control' value={username} placeholder='Enter Username' onChange={setUsername}></input>
        </div>
        <div className='form-group mb-2'>
            <label className='form-label'>Enter Password</label>
            <input className='form-control' value={pass} placeholder='Enter Password' onChange={setPass}></input>
        </div>
        <button className='btn btn-info' onClick={(e)=>handleRegister(e)}>Register</button>
    </div>
  )
}

export default RegisterComponent