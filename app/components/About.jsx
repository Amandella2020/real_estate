'use client'

import React, {useState} from 'react'
import { motion } from 'framer-motion'
import CountUp from 'react-countup'




function About() {

  const [showAbout, setShowAbout] = useState(false);

  
  return (
    <motion.div
      initial={{ opacity: 0, x: 200 }}
      transition={{ duration: 1 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}

      className='flex flex-col items-center justify-center container mx-auto p-10 md:px-15 lg:px-32 w-full overflow-hidden'
      id='About'
    >
   

      <h1 className='text-2xl sm:text-4xl font-bold mb-2'>
        About <span className='underline underline-offset-4 decoration-2 font-light'>Our Brand</span>
      </h1>

      <p className='text-gray-500 max-w-80 text-center mb-8'>
        Passionate About Properties, Dedicated to Your Vision
      </p>

      <div className='flex flex-col md:flex-row items-center md:items-start gap-8 md:gap-10'>

        {/* IMAGE (FIXED MOBILE SIZE) */}
        <img
          src='House3-2.jpg'
          alt=''
          className='w-[65%] sm:w-[50%] md:w-1/2 lg:w-[45%] max-h-[250px] sm:max-h-[350px] md:max-h-none mx-auto object-cover rounded-lg'
        />

        {/* TEXT */}
        <div className='flex flex-col items-center md:items-start text-gray-600 w-full'>

          <div className='grid grid-cols-2 gap-6 md:gap-10 w-full 2xl:pr-28 mt-6 md:mt-0'>
            <div>
              <p className='text-4xl font-medium text-gray-800'>
                <CountUp end={10} duration={2}     enableScrollSpy scrollSpyOnce />+
              </p>
              <p>Years of Excellence</p>
            </div>

            <div>
              <p className='text-4xl font-medium text-gray-800'>
                <CountUp end={12} duration={2} enableScrollSpy scrollSpyOnce />+
              </p>
              <p>Project Completed</p>
            </div>

            <div>
              <p className='text-4xl font-medium text-gray-800'>
                <CountUp end={20} duration={2}enableScrollSpy scrollSpyOnce />+
              </p>
              <p>Mn. Sq. Ft. Delivered</p>
            </div>

            <div>
              <p className='text-4xl font-medium text-gray-800'>
                <CountUp end={25} duration={2} enableScrollSpy scrollSpyOnce />+
                </p>
              <p>Ongoing Projects</p>
            </div>
          </div>

          <p className='my-10 max-w-lg text-center md:text-left'>
            Lorem Ipsum is simply dummy text of the printing and typesetting industry.
          </p>

          <button  onClick={() => setShowAbout(true)} className='bg-blue-600 text-white px-6 py-2 rounded'>
            Learn more
          </button>

        </div>
      </div>

    {showAbout && (
  <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
    <div className="bg-white rounded-xl max-w-3xl w-full p-8 max-h-[80vh] overflow-y-auto relative">

      <button
        onClick={() => setShowAbout(false)}
        className="absolute top-4 right-4 text-gray-500 hover:text-black text-2xl"
      >
        ×
      </button>

      <h1 className='text-2xl sm:text-4xl font-bold mb-2 text-center'> About
        <span className='underline underline-offset-4 decoration-2 font-light'>
            {" "}Our Company
        </span>
        </h1>

      <p className="text-gray-600 mb-4">
        Welcome to our company, where we are committed to helping
        individuals, families, and investors find the perfect property
        to meet their needs. With a passion for excellence and a deep
        understanding of the real estate market, we provide trusted
        guidance and professional services every step of the way.
      </p>

      <p className="text-gray-600 mb-4">
        Our mission is to make property buying, selling, and investing
        a seamless and rewarding experience. Whether you are searching
        for your dream home, looking to sell a property, or exploring
        investment opportunities, our experienced team is dedicated to
        delivering personalized solutions tailored to your goals.
      </p>

      <p className="text-gray-600 mb-4">
        We pride ourselves on integrity, transparency, and customer
        satisfaction. By combining market expertise with innovative
        strategies, we help our clients make informed decisions and
        achieve the best possible outcomes.
      </p>

      <h3 className="text-xl font-semibold mt-6 mb-3">
        Why Choose Us?
      </h3>

      <ul className="list-disc pl-6 text-gray-600 space-y-2">
        <li>Professional and experienced team</li>
        <li>Personalized client-focused service</li>
        <li>Deep knowledge of the local market</li>
        <li>Transparent and trustworthy guidance</li>
        <li>Commitment to delivering exceptional results</li>
      </ul>

      <div className="mt-8">
        <button
          onClick={() => setShowAbout(false)}
          className="bg-blue-600 text-white px-6 py-2 rounded-lg"
        >
          Close
        </button>
      </div>

    </div>
  </div>
      )}

    </motion.div>
  )
}

export default About