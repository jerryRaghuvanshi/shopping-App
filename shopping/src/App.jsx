import { useState } from 'react'
import Navbar from './components/Navbar'
import './App.css'
import Home from './pages/Home'
import Cart from './pages/Cart'
import { Routes,Route } from 'react-router-dom'
import { Toaster } from "react-hot-toast";


function App() {
  const [count, setCount] = useState(0)

  return (
   <div>
    <div className="bg-slate-900">
    <Navbar>
      
    </Navbar>
   </div>
   <Toaster />
   <Routes>
    <Route path='/' element={<Home/>}> </Route>
    <Route path='/Cart' element={<Cart/>}> </Route>


   </Routes>
   </div>
  )
}

export default App
