import React from 'react'
import Navbar from './Components/Shared/Navbar'
import Footer from './Components/Shared/Footer'
import Home from './Pages/Home'
import {BrowserRouter,Routes ,Route} from'react-router-dom'
import Content from './Components/Content'
import Services from './Pages/Services'

function App() {
  return (
    <BrowserRouter>
      <Navbar/>

    <Routes>
      <Route path='/' element={<Home/>} />
      <Route path='/About' element={<Content/>}/>
      <Route path='/Services' element={<Services/>}/>
      {/* <Route path='/Blog' element={<Blogs/>}/> */}
    </Routes>


      <Footer/>
    </BrowserRouter>
  )
}

export default App
