'use client'

import React, { useEffect, useState } from 'react'

const Navbar = () => {
  const [showMobileMenu, SetshowMobileMenu] = useState(false)
  useEffect(() =>{
    if(showMobileMenu){
      document.body.style.overflow = 'hidden'
    }else{
      document.body.style.overflow = 'auto'
    }
    return ()=>{
      document.body.style.overflow = 'auto'
    }
  }, [showMobileMenu])
  
  return (
    <div className='absolute top-2 left-0 w-full z-10 '>
        <div className='w-full flex justify-between items-center py-4 px-6 md:px-20 lg:px-32 bg-transparent gap-x-10' >

            <div className='flex items-center gap-2 text-3xl'>
               <img src='logo3.png' alt=''/>
               <h1 style={{color: 'white'}}>Estate</h1>
            </div>
            <ul className='hidden md:flex gap-7 text-white font-bold '>
                <a href='#Header' className='cursor-pointer hover:text-black'>Home</a>
                <a href='#About' className='cursor-pointer hover:text-black'>About</a>
                <a href='#Projects' className='cursor-pointer hover:text-black'>Projects</a>
                <a href='#Testimonials' className='cursor-pointer hover:text-black'>Testimonials</a>
            </ul>
            <button className='hidden md:block bg-white px-8 py-2 rounded-full '>Sign up</button>
            <img onClick={() => SetshowMobileMenu(true)} src='menu2.png'  className='md:hidden w-7 cursor-pointer' alt='' />
          </div>
          {/* ---------Mobile menu------- */}
          <div className={`md:hidden ${showMobileMenu ? 'fixed w-full' :  'h-0 w-0'} right-0 top-0 bottom-0 overflow-hidden bg-white transition-all`}>
            <div className= 'flex justify-end p-6 cursor-pointer'>
            <img onClick={() => SetshowMobileMenu(false)}src='close.png'  className='w-6' alt='' />
            </div>
            <ul className='flex flex-col items-center gap-2 mt-5 px-5 text-lg font-medium'>
              <a onClick={() => SetshowMobileMenu(false)}href="#Header" className='px-4 py-4 rounded-full inline-blok'>Home</a>
              <a onClick={() => SetshowMobileMenu(false)}href="#About" className='px-4 py-4 rounded-full inline-blok'>About</a>
              <a onClick={() => SetshowMobileMenu(false)}href="#Projects" className='px-4 py-4 rounded-full inline-blok'>Projects</a>
              <a onClick={() => SetshowMobileMenu(false)}href="#Testimonials" className='px-4 py-4 rounded-full inline-blok'>Testimonials</a>
            </ul>
          </div>
    </div>
  )
}

export default Navbar