import React from 'react'
import Navbar from './Navbar'
import {motion} from "framer-motion"

function Header() {
  return (
    <div className='min-h-screen mb-4 bg-cover bg-center flex items-center w-full overflow-hidden ' style = {{backgroundImage: "url('/house08.png')"}} id='Header'>
    <Navbar/>
    <motion.div 
    initial = {{opacity: 0, y:100}}
    transition ={{duration:1.5}}
    whileInView= {{opacity: 1, y:0}}
    viewport={{once:true}}
    
    className=' text-center mx-auto py-4  md:px-5 lg:px-20 px-2 text-white'>
        <h2 className='text-5xl  sm: text-1xl md: text-[70px] inline-block max-w-3xl font-semibold pt-20'>Explore homes that fit your dreams</h2>
    <div className="space-x-3 sm:space-x-6 mt-16">
  <a href="#Projects" className="border border-white px-3 py-1 text-sm rounded font-bold sm:px-8 sm:py-3 sm:text-base">  Projects </a>

  <a href="#Contact" className="bg-blue-500 px-3 py-1 text-sm rounded font-bold sm:px-8 sm:py-3 sm:text-base" > Contact Us  </a>
</div>
    </motion.div>
    </div>
  )
}

export default Header