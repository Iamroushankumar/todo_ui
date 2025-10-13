import React, { useState } from 'react'
import { loginUser, saveToken, saveUserName } from '../services/AuthService'
import { useNavigate } from 'react-router-dom'

const LoginComponent = () => {

const [username,setUsername]=  useState("")
const [password,setpassword] =useState("")
 const navigator = useNavigate()
async function handleLogin(e){
    e.preventDefault()
    const userdetail = {username,password}
 await loginUser(userdetail).then((Response)=>{
    console.log(Response.data)
   const toeken = 'Bearer '+Response.data.jwt
   const username = Response.data.username
   saveUserName(username)
   saveToken(toeken)
   navigator("/todos")
            window.location.reload(false);

 }).catch((error)=>{console.error(error)})
}

  return (
    <div className='container'>
        <div className='form-group mb-2'>
            <label className='form-label'>Enter Username</label>
            <input className='form-control' name='username' placeholder='Enter Username' value={username} onChange={(e)=>setUsername(e.target.value)}></input>
        </div>
        <div className='form-group'>
            <label className='form-label'>Enter Password</label>
            <input className='form-control' placeholder='Enter Password' name='password' onChange={(e)=>setpassword(e.target.value)}></input>
        </div>
        <button className='btn btn-info' onClick={(e)=>handleLogin(e)}>Login</button>
    </div>
  )
}

export default LoginComponent