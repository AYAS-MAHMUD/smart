import React from 'react'
import Navbar from '../component/Navbar'
import { Outlet } from 'react-router'
import Footer from '../component/Footer'

export const RootLayout = () => {
  return (
    <div>
        <Navbar/>
        <main className='min-h-160'>
          <Outlet/>
        </main>
        <Footer/>
    </div>
  )
}
