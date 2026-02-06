
import './App.css'
import Navbar from "./components/navbar/navbar"
import { Routes, Route } from 'react-router-dom'
import Home from "./pages/home/home"
import Cart from "./pages/cart/cart"
import Placeorder from './pages/placeorder/placeorder'
import Footer from './components/footer/footer'
import { useState } from 'react'
import Login from './components/loginpop/login'


function App() {

  const [showLogin,setShowLogin] = useState(false)

  return (
    <>
    {showLogin?<Login setShowLogin={setShowLogin}/> : <> </>}
      <Navbar setShowLogin = {setShowLogin} />
      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/cart' element ={<Cart/>} />
        <Route path='/order' element={<Placeorder/>} /> 
      </Routes>
      <Footer/>
    </>
  )
}

export default App
