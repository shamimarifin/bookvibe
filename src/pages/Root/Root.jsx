import React from 'react'
import { Outlet } from 'react-router'
import Footer from '../../components/Footer/Footer'
import Navbar from '../../components/Header/Navbar'
import { ToastContainer } from 'react-toastify'


const Root = () => {
  return (
    <div className='max-w-6xl mx-auto'>
      <Navbar></Navbar>
      <Outlet></Outlet>
      <Footer></Footer>
      <ToastContainer/>
    </div>
  )
}

export default Root