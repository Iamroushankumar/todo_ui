import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import ListTodoComponent from './components/ListTodoComponent'
import HeaderComponent from './components/HeaderComponent'
import FooterComponent from './components/FooterComponent'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import AddTodoComponent from './components/AddTodoComponent'
import { isUserLogin } from './services/AuthService'
import LoginComponent from './components/LoginComponent'
function App() {
  const [count, setCount] = useState(0)


  function AuthenticatedRoute({children}){
    if(isUserLogin){
      return children
    }else{
      return <Navigate to="/"/>
    }

  }
  return (
    <>
      <BrowserRouter>
        <HeaderComponent />
        <Routes>
          <Route path="/" element={<LoginComponent />}></Route>
          
          <Route path='/todos' element={
            <AuthenticatedRoute>
            <ListTodoComponent/>

            </AuthenticatedRoute>
            
            }>

            
          </Route>
          <Route path='/add-todo' element={
            <AuthenticatedRoute>
            <AddTodoComponent/>

            </AuthenticatedRoute>
            
            }></Route>
          <Route path='/update-todo/:id' element={
            <AuthenticatedRoute>
            <AddTodoComponent/>

            </AuthenticatedRoute>
            }></Route>
        </Routes>
        <FooterComponent />
      </BrowserRouter>

    </>
  )
}

export default App
