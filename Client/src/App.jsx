import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import {BrowserRouter, Router, Route, Routes} from 'react-router-dom'
import 'bootstrap/dist/css/bootstrap.min.css'
import Users from './Users'
import CreateUser from './CreateUser'
import UpdateUsers from './UpdateUsers'

function App() {
  const [count, setCount] = useState(0)

  return (
   <div>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Users></Users>}></Route>
          <Route path='/create' element={<CreateUser></CreateUser>}></Route>
          <Route path='/update/:id' element={<UpdateUsers></UpdateUsers>}></Route>
        </Routes>
      </BrowserRouter>

   </div>
  )
}

export default App
