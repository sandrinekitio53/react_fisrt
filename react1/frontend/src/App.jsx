import './App.css'
import Dash from './component/dash'
import Login from './component/login'
import Signup from './component/signup'

import {BrowserRouter, Routes, Route } from 'react-router-dom'

const App = () => {
  return (
    <BrowserRouter>
    <Routes>
      <Route path='/' element={<Login/>}></Route>
      <Route path='/signup' element={<Signup />}></Route>
      <Route path='/owner' element={<Dash/>}></Route>
    </Routes>
    
    </BrowserRouter>
   
  )
}

export default App
