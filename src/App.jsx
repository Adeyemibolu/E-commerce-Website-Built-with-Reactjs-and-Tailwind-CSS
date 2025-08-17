import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Home from './Pages/home/Home'
import {Person} from '@mui/icons-material'
import { Profile } from './Pages/profile/Profile'

function App() {

  return(
    <div>
      {/* <Person/> */}
      {/* <Home/> */}
    <Profile/>
    </div>
    
  )

}

export default App
