import { useState } from 'react'
import {BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import './App.css'
import Vans from './pages/vans/Vans.jsx'
import VanDetail from './pages/vans/VanDetail.jsx'
import Layout from './Components/Layout.jsx'
import Dashboard from './pages/Hosts/Dashboard.jsx'
import Income from './pages/Hosts/Income.jsx'
import Reviews from './pages/Hosts/Reviews.jsx'
import HostsLayout from './pages/Hosts/HostsLayout.jsx'
import VansHost from './pages/Hosts/Vans.jsx'
import HostVansDetail from './pages/Hosts/HostVansDetail.jsx'
import HostVanInfo from './pages/Hosts/HostVanInfo.jsx'
import HostVanPricing from './pages/Hosts/HostVanPricing.jsx'
import  HostVanPhoto from './pages/Hosts/HostVanPhoto.jsx'
import PageNotFound from './pages/PageNotFound.jsx'




function App() {
  

  return (
    <div className="app">
    <BrowserRouter>
   
    <Routes>
      <Route path="/"  element={<Layout />}>
      <Route index element={<Home />} />
    
      <Route path="about" element={<About />} />
      <Route path="vans" element={<Vans />} />
      <Route path="vans/:id" element={<VanDetail />} />
        <Route path="Hosts" element = {<HostsLayout/>}>
      <Route index element = {<Dashboard/>}/>
      <Route path="Review" element = {<Reviews/>}/>
    
      <Route path="Income" element = {<Income/>}/>
        <Route path="Vans" element = {<VansHost/>}/>
      <Route path="vans/:id" element = {<HostVansDetail/>}>
              <Route index element = {<HostVanInfo/>}/>
              <Route path="pricing" element = {<HostVanPricing/>}/>
              <Route path="photo" element = {<HostVanPhoto/>}/>
      </Route>
      </Route>
      <Route path="*" element={<PageNotFound/>}/>

</Route>   
      </Routes>

   </BrowserRouter>
   </div>
  )
}

export default App
