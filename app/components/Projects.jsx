'use client'

import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'

function Projects() {

  const cards = [
    { img: "house4.jfif", title: "Skyline Haven", price: "2,50,000", location: "California" },
    { img: "house10.webp", title: "Vista Verde", price: "2,50,000", location: "San Francisco" },
    { img: "house5.jfif", title: "Serenity Suites", price: "2,50,000", location: "Chicago" },
    { img: "house13.jfif", title: "Central Square", price: "2,50,000", location: "Los Angeles" },
    { img: "house9.webp", title: "Pluto Cagen", price: "2,50,000", location: "San Francisco" },
    { img: "house06.webp", title: "Optus Cape", price: "2,50,000", location: "California" },
    { img: "house11.webp", title: "Optus Cape", price: "2,50,000", location: "California" },
    { img: "house12.jfif", title: "Morgue Vent", price: "2,50,000", location: "Virginia" },
  ]

  const [index, setIndex] = useState(0)
  const [cardsPerView, setCardsPerView] = useState(3)

  // RESPONSIVE BREAKPOINTS
  useEffect(() => {
    const update = () => {
      if (window.innerWidth < 640) {
        setCardsPerView(1)
      } else if (window.innerWidth < 1024) {
        setCardsPerView(2)
      } else {
        setCardsPerView(3)
      }
    }

    update()
    window.addEventListener('resize', update)

    return () => window.removeEventListener('resize', update)
  }, [])

  // MAX INDEX (based on full card movement)
  const maxIndex = cards.length - cardsPerView

  const next = () => {
    setIndex(prev => (prev < maxIndex ? prev + 1 : prev))
  }

  const prev = () => {
    setIndex(prev => (prev > 0 ? prev - 1 : prev))
  }

  // CARD WIDTH (responsive step size)
  const getTranslateValue = () => {
    if (cardsPerView === 1) return 100
    if (cardsPerView === 2) return 50
    return 33.333
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: -200 }}
      transition={{ duration: 1 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      className='container mx-auto p-6 md:px-20 lg:px-32 w-full'
      id='Projects'
    >

      {/* HEADER */}
      <div className='flex flex-col items-center mb-5 lg:mt-10'>
        <h1 className='text-2xl sm:text-4xl font-bold mb-2 text-center'>
          Projects
          <span className='underline underline-offset-4 decoration-2 font-light'>
            {" "}Completed
          </span>
        </h1>

        <p className='text-gray-500 max-w-80 text-center mb-8'>
          Crafting Spaces, Building Legacies-Explore Our Portfolio
        </p>
      </div>


      {/* ARROWS */}
      <div className='flex justify-between items-center mb-6'>
        <h2 className='text-sm font-semibold text-gray-700 sm:px-8 sm:text-base'>
          Featured Projects
        </h2>

        <div className='flex gap-4'>
          <button
            onClick={prev}
            className='w-10 h-10 rounded-full bg-gray-200 hover:bg-gray-300 flex items-center justify-center'
          >
            <ChevronLeft />
          </button>

          <button
            onClick={next}
            className='w-10 h-10 rounded-full bg-gray-200 hover:bg-gray-300 flex items-center justify-center'
          >
            <ChevronRight />
          </button>
        </div>
      </div>


      {/* SLIDER WRAPPER */}
      <div className='overflow-hidden'>

        <div
          className='flex transition-transform duration-500 ease-in-out'
          style={{
            transform: `translateX(-${index * getTranslateValue()}%)`
          }}
        >

          {cards.map((card, i) => (
            <div
              key={i}
              className='min-w-full sm:min-w-[50%] lg:min-w-[33.333%] p-4'
            >

              <div className='relative'>

                <img
                  src={card.img}
                  className='w-full h-[300px] object-cover rounded-xl'
                />

                <div className='absolute left-0 right-0 bottom-5 flex justify-center'>
                  <div className='bg-white px-4 py-2 shadow-md rounded-lg text-center'>

                    <h2 className='text-xl font-semibold text-gray-800'>
                      {card.title}
                    </h2>

                    <p className='text-gray-500 text-sm'>
                      ${card.price} <span>| {card.location}</span>
                    </p>

                  </div>
                </div>

              </div>

            </div>
          ))}

        </div>

      </div>

    </motion.div>
  )
}

export default Projects