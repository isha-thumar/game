import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Seco from './pages/Seco'
import { BrowserRouter, Route, Routes, useNavigate } from 'react-router-dom'
import Fisrt from './pages/Fisrt'

function App() {
 

  return (
    <>
    <BrowserRouter>
    <Routes>
        <Route path='/' element={<Fisrt/>}></Route>
         <Route path='/seco' element={<Seco/>}></Route>
    </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
