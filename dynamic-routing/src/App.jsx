import React from 'react'
import Navbar from './Components/Navbar'
import Footer from './Components/Footer'
import Home from './Pages/Home'
import { Route, Routes } from 'react-router-dom'
import About from './Pages/About'
import Product from './Pages/Product'
import  Notfound from './Pages/Notfound'
import Men from './Pages/Men'
import Women from './Pages/Women'
import Courses from './Pages/Courses'
import Coursedetail from './Pages/Coursedetail'
import Navbar2 from './Components/Navbar2'
const App = () => {
  return (
    <div className='h-screen bg-black text-white'>
      <Navbar/>
      <Navbar2/>
      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/about' element={<About/>} />
        <Route path='/Courses' element={<Courses/>}>
        <Route path='/Courses/:id' element={<Coursedetail/>}/>
        
        
        </Route>

        <Route path='/Product' element={<Product/>}>
        
        <Route path='Men' element={<Men/>}/>
        <Route path='Women' element={<Women/>}/>
      
        
        </Route>
        <Route path='*' element={<Notfound/>} />
        
      </Routes>
      
      <Footer/>
    </div>
  )
}

export default App
