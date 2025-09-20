import React from 'react'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import NpmNavBar from './components/NpmNavBar'
import NpmHome from './pages/NpmHome'
import NpmAbout from './pages/NpmAbout'
import NpmContact from './pages/NpmContact'
import NpmProduct from './pages/NpmProduct'
import NpmProductDetail from './pages/NpmProductDetail'
import NpmNotFound from './pages/NpmNotFound'

export default function NpmApp() {
  return (
     <div className='container border'>
        <h1>React Route - Demo [Nguyễn Phi Mạnh ]</h1>
        <hr/>
        <BrowserRouter>
            <NpmNavBar />
            <Routes>
                <Route path='/' element={<NpmHome />} />
                <Route path='/about' element = {<NpmAbout />} />
                <Route path='/contact' element = {<NpmContact />} />

                
                <Route path='/products' element = {<NpmProduct />} >
                  <Route path=":id" element = {<NpmProductDetail />} />
                </Route>

                
                <Route path='*' element = {<NpmNotFound />} />
            </Routes>
        </BrowserRouter>
    </div>
  )
  
}
