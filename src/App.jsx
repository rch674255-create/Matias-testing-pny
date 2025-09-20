import React from 'react'
import './App.css'
import Navbar from './components/Navbar/Navbar'
import Home from './components/Home/home'
import About from './components/About/About'
import Works from './components/Works/Works'
import Services from './components/Services/Services'
import Testimonial from './components/Testimonial/Testimonial'
import Blog from './components/Blog/Blog'
import Contact from './components/Contact/Contact'
import { Route, Routes } from 'react-router-dom'



function App() {
 

  return (
    <>
    <img src="back.jpg" alt="" />
  
  
   <Navbar />
 
 {/* 
   <Home />  
   <About />
    <Works /> */}
    {/* <Services /> */}
  {/* <Testimonial /> */}

  {/* <Blog /> */}
 
{/* <Contact /> */}
 
<Routes>
  <Route path='/' element={<Home />}/>
  <Route path='/about' element={<About />}/>
  <Route path='/works' element={<Works />}/>
  <Route path='/services' element={<Services />}/>
  <Route path='/testimonial' element={<Testimonial />}/>
  <Route path='/blog' element={<Blog />}/>
  <Route path='/contact' element={<Contact />}/>
</Routes>


    </>

  )
}

export default App
