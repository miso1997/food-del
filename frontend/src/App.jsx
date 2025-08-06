import React from 'react'
import Home from './pages/home/Home'
import Navbar from './components/Navbar'
import Cart from './pages/cart/Cart'
import Placeorder from './pages/placeorder/Placeorder'
import { Route, Routes } from 'react-router-dom'
import Login from './components/Login'
import { useState } from 'react'


const App = () => {
    const [showlogin, setshowlogin]=useState(false)

  return (
    <>
    {showlogin? <Login setshowlogin={setshowlogin}/> : <></>}
    <div>
      <Navbar setshowlogin={setshowlogin}/>
      <Routes>
      <Route path='/' element={<Home/>}></Route>
      <Route path='/Cart' element={<Cart />}></Route>
      <Route path='/placeorder' element={<Placeorder/>}></Route>
      </Routes>
    </div>
    </>

  )
}

export default App
