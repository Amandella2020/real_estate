import React from 'react'
import { motion } from 'framer-motion'

function Testimonials() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 100 }}
      transition={{ duration: 1 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      className='flex flex-wrap justify-center gap-5 p-5 md:px-10 lg:px-32'
      id='Testimonials'
    >

      {/* Heading */}
      <div className='flex flex-col items-center container mx-auto pt-6 md:px-20 lg:px-32 w-full'>

        <h1 className='text-2xl sm:text-4xl font-bold mb-2 text-center'>
          Customer
          <span className='underline underline-offset-4 decoration-2 font-light'>
            {" "}Testimonials
          </span>
        </h1>

        <p className='text-gray-500 max-w-80 text-center mb-5'>
          Real Stories from Those Who Found Home with US
        </p>
      </div>

      {/* Testimonials */}
      <div className='flex flex-col lg:flex-row justify-center items-center gap-8 w-full'>

        <div className='w-[340px] border-none shadow-xl rounded px-8 py-12 text-center'>
          <img src='Pic1.jpg' alt='' className='w-20 h-20 mx-auto mb-4' />

          <h2 className='text-xl text-gray-700 font-bold'>Azuka Nnadi</h2>
          <p className='text-gray-500 mb-4 text-sm'>Marketing Manager</p>

          <div className="flex justify-center">
            <span className="text-yellow-400 text-lg">★★★★</span>
          </div>

          <p className='text-gray-600'>
            From the very first meeting, they understood my vision and helped me find the perfect property.
            Their attention to detail and commitment to client satisfaction is unmatched.
          </p>
        </div>

        <div className='w-[340px] border-none shadow-xl rounded px-8 py-12 text-center'>
          <img src='Pic2.jpg' alt='' className='w-20 h-20 mx-auto mb-4' />

          <h2 className='text-xl text-gray-700 font-bold'>Serah Jackman</h2>
          <p className='text-gray-500 mb-4 text-sm'>UI/UX Designer</p>

          <div className="flex justify-center">
            <span className="text-yellow-400 text-lg">★★★★★</span>
          </div>

          <p className='text-gray-600'>
            From the very first meeting, they understood my vision and helped me find the perfect property.
            Their attention to detail and commitment to client satisfaction is unmatched.
          </p>
        </div>

        <div className='w-[340px] border-none shadow-xl rounded px-8 py-12 text-center'>
          <img src='Pic4.jpg' alt='' className='w-20 h-20 mx-auto mb-4' />

          <h2 className='text-xl text-gray-700 font-bold'>Richard Nelson</h2>
          <p className='text-gray-500 mb-4 text-sm'>Business Development Manager</p>

          <div className="flex justify-center">
            <span className="text-yellow-400 text-lg">★★★★</span>
          </div>

          <p className='text-gray-600'>
            From the very first meeting, they understood my vision and helped me find the perfect property.
            Their attention to detail and commitment to client satisfaction is unmatched.
          </p>
        </div>

      </div>

    </motion.div>
  )
}

export default Testimonials