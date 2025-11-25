import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import banner from "../../assets/banner.png"


const Banner = () => {
  return (
    <div className='flex items-center max-h-[500px] justify-between gap-12'>
      {/* Left Content */}
      <motion.div
        className='flex-1 max-w-2xl'
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <motion.h1
          className='mt-20 font-bold text-4xl lg:text-5xl text-gray-800 leading-tight'
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          New releases this week
        </motion.h1>

        <motion.p
          className='mt-5 max-w-lg text-gray-600 text-lg leading-relaxed'
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          Catch up on the latest releases to keep up with the trends
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <Link>
            <button className='bg-primary rounded hover:rounded-3xl p-3 mt-7 hover:bg-secondary hover:cursor-pointer px-7 transition-all duration-300 ease-in-out hover:text-white font-primary font-bold text-gray-800'>
              <span className='relative z-10 flex items-center gap-2'>
                Explore
                <svg className='w-5 h-5 transform group-hover:translate-x-1 transition-transform duration-300' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                  <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M13 7l5 5m0 0l-5 5m5-5H6' />
                </svg>
              </span>


            </button>
          </Link>
        </motion.div>
      </motion.div>

      {/* Right Side - Animated Book */}
      <motion.div
        className='flex-1 flex justify-center items-center relative'
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 0.8, ease: "easeOut" }}
      >
        {/* Floating Background Elements */}
        <motion.div
          className='absolute top-10 left-10 w-20 h-20 bg-primary/10 rounded-full'
          animate={{
            y: [-10, 10, -10],
            scale: [1, 1.1, 1]
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />

        <motion.div
          className='absolute bottom-10 right-10 w-16 h-16 bg-secondary/10 rounded-full'
          animate={{
            y: [10, -10, 10],
            scale: [1.1, 1, 1.1]
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1
          }}
        />

        {/* Main Book */}
        <motion.img
          src={banner}
          alt="Book Banner"
          className="w-[250px] h-[350px] object-cover "
          initial={{ rotateY: 0 }}
          whileHover={{ rotateY: 25, scale: 1.05 }}
          transition={{ type: "spring", stiffness: 150 }}
        />



        {/* Decorative Elements */}
        <motion.div
          className='absolute top-0 right-0 text-6xl opacity-20'
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        >
          📚
        </motion.div>
      </motion.div>
    </div>
  )
}

export default Banner