import React, { useEffect, useState } from 'react'
// Import Swiper React components
import {ChevronLeft, ChevronRight } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
// Import Swiper styles
import "swiper/css";
import 'swiper/css/navigation';
import "swiper/css/pagination";
import { motion } from 'framer-motion'
import { Navigation, Pagination } from 'swiper/modules';
import BookCard from '../books/BookCard';

const Recommended = () => {
  const [books, setBooks] = useState([]);
  
  useEffect(() => {
    fetch("books.json")
      .then((res) => res.json())
      .then((data) => setBooks(data));
  }, []);

  return (
    <motion.div 
    className="py-20"
    initial={{opacity:0,x:-50}}
    animate={{opacity:1,x:0}}
    transition={{duration:0.8,ease:"easeOut"}}
    >
      <h2 className="font-bold text-[20px] mb-8 text-gray-800">Recommended For You</h2>
      
      {/* Wrap Swiper and buttons in a relative container */}
      <div className="relative">
        <Swiper
          navigation={{
            prevEl: '.swiper-button-prev-rec',
            nextEl: '.swiper-button-next-rec',
          }}
          modules={[Navigation, Pagination]}
          slidesPerView={1}
          spaceBetween={30}
          breakpoints={{
            640: {
              slidesPerView: 1,
              spaceBetween: 20,
            },
            768: {
              slidesPerView: 2,
              spaceBetween: 40,
            },
            1024: {
              slidesPerView: 2,
              spaceBetween: 50,
            },
            1180: {
              slidesPerView: 2.7,
              spaceBetween: 50,
            },
          }}
          className="mySwiper"
        >
          {books.length > 0 &&
            books.map((book, index) => (
              <SwiperSlide key={index}>
                <BookCard book={book} />
              </SwiperSlide>
            ))}
        </Swiper>

        {/* Navigation buttons inside the relative container */}
        <button
          className="swiper-button-prev-rec absolute left-0 top-1/2 -translate-y-1/2 z-10
            bg-white hover:bg-gray-100 rounded-full p-2 shadow-lg
            transition-all duration-200 hover:scale-110 active:scale-95
            disabled:opacity-50 disabled:cursor-not-allowed"
          aria-label="Previous slide"
        >
          <ChevronLeft className="w-6 h-6 text-gray-800" />
        </button>
        
        <button
          className="swiper-button-next-rec absolute right-0 top-1/2 -translate-y-1/2 z-10
            bg-white hover:bg-gray-100 rounded-full p-2 shadow-lg
            transition-all duration-200 hover:scale-110 active:scale-95
            disabled:opacity-50 disabled:cursor-not-allowed"
          aria-label="Next slide"
        >
          <ChevronRight className="w-6 h-6 text-gray-800" />
        </button>
      </div>
    </motion.div>
  )
}

export default Recommended