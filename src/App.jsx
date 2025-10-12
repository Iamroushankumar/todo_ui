import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import ListTodoComponent from './components/ListTodoComponent'
import HeaderComponent from './components/HeaderComponent'
import FooterComponent from './components/FooterComponent'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import AddTodoComponent from './components/AddTodoComponent'
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <BrowserRouter>
        <HeaderComponent />
        <Routes>
          <Route path="/" element={<ListTodoComponent />}></Route>
          <Route path='/todos' element={<ListTodoComponent/>}></Route>
          <Route path='/add-todo' element={<AddTodoComponent/>}></Route>
          <Route path='/update-todo/:id' element={<AddTodoComponent/>}></Route>
        </Routes>
        <FooterComponent />
      </BrowserRouter>

    </>
  )
}

export default App
