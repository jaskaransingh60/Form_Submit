import React from 'react'
import User from './assets/User'
import Users from './assets/User'
import CreateUser from './assets/CreateUser'
import UpdateUser from './assets/UpdateUser'
import { BrowserRouter, Route, Routes } from 'react-router-dom'

const App = () => {
  return (
     <>
    <BrowserRouter>
    <Routes>
      <Route path='/' element={<Users />}/>
      <Route path='/create' element={<CreateUser />}/>
      <Route path='/update/:id' element={<UpdateUser />}/>
    </Routes>
    </BrowserRouter>
    </>
  )
}

export default App