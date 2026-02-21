import { React, useEffect, useState } from 'react'
import Home from './Pages/Home'
import {Navigate, Route, Routes, useLocation} from 'react-router-dom'
import {CartProvider} from './CartContext'
import Contact from './Pages/Contact'
import Items from './Pages/Items'
import Login from './Pages/Login'
import Signup from './Pages/Signup'
import Logout from './Pages/Logout'
import Navbar from './Components/Navbar'
import Cart from './Pages/Cart'


const ScrollToTop = () => {
  const {pathname} = useLocation();

  useEffect(() => {
    window.scrollTo(0,0)
  }, [pathname]);
  return null;
}

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(
    Boolean(localStorage.getItem('authToken'))
  )
  useEffect(() => {
    const handler = () => {
      setIsAuthenticated(Boolean(localStorage.getItem('authToken')))
    }
    window.addEventListener('authStateChanged', handler)
    return () => window.removeEventListener('authstateChanged', handler)
  }, [])

  return(  
    <CartProvider>
      <ScrollToTop/>
      <Navbar isAuthenticated={isAuthenticated}/>
       <Routes>
       <Route path='/' element={<Home/>}/>
      <Route path='/contact' element={<Contact/>}/>
      <Route path='/items' element={<Items/>}/>
      <Route path='/cart' element={isAuthenticated ? <Cart/> : <Navigate replace to='/login'/>}/>
     
      <Route path='/login' element={<Login/>} />
      <Route path='/signup' element={<Signup/>}/>
      <Route path='/logout' element={<Logout/>}/>
      

      <Route path='/'  element={<Navigate replace to='/' />}/>

      </Routes>
    </CartProvider>
    
  )

}

export default App
