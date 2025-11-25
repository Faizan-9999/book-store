import React, { useEffect, useState } from "react";
import { ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";
import BookCard from "../books/BookCard";
// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";
// Import Swiper styles
import "swiper/css";
import 'swiper/css/navigation';
import "swiper/css/pagination";
import { motion } from 'framer-motion'
import { Navigation, Pagination } from 'swiper/modules';

const TopSellers = () => {
  const [books, setBooks] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("Choose a genre");
  
  const categories = [
    "Choose a genre",
    "Business",
    "Fiction",
    "Horror",
    "Adventure",
  ];

  useEffect(() => {
    fetch("books.json")
      .then((res) => res.json())
      .then((data) => setBooks(data));
  }, []);

  const filteredBooks =
    selectedCategory === "Choose a genre"
      ? books
      : books.filter(
          (book) => book.category === selectedCategory.toLowerCase()
        );

  console.log(filteredBooks);

  return (
    <motion.div 
    className="py-20"
    initial={{opacity:0,x:-50}}
    animate={{opacity:1,x:0}}
    transition={{duration:0.8,ease:"easeOut"}}
    >
      <h2 className="font-bold text-[20px] mb-4 text-gray-800">Top Sellers</h2>
      
      {/* Dropdown container */}
      <div className="relative inline-block w-64 mb-8">
        <select
          onChange={(e) => setSelectedCategory(e.target.value)}
          name="category"
          id="category"
          className="appearance-none w-full bg-gray-100 text-gray-800 font-medium border border-gray-300
            focus:ring-2 focus:ring-primary focus:border-primary
            hover:cursor-pointer rounded-lg px-3 pr-10 py-2 shadow-sm
            transition-all duration-200 ease-in-out focus:scale-105 focus:shadow-md active:scale-95"
          onFocus={() => setIsOpen(true)}
          onBlur={() => setIsOpen(false)}
        >
          {categories.map((category, index) => (
            <option
              key={index}
              value={category}
              className="text-gray-800 bg-white"
            >
              {category}
            </option>
          ))}
        </select>
        
        {/* Chevron - pointer-events-none allows clicks to pass through */}
        <ChevronDown
          className={`absolute right-3 top-1/2 -translate-y-1/2 text-gray-600 pointer-events-none
            transition-transform duration-200 ${
              isOpen ? "rotate-180" : "rotate-0"
            }`}
        />
      </div>

      {/* Swiper with custom navigation */}
      <div className="relative">
        <Swiper
          navigation={{
            prevEl: '.swiper-button-prev-ts',
            nextEl: '.swiper-button-next-ts',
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
          {filteredBooks.length > 0 &&
            filteredBooks.map((book, index) => (
              <SwiperSlide key={index}>
                <BookCard book={book} />
              </SwiperSlide>
            ))}
        </Swiper>

        {/* Custom Navigation Buttons */}
        <button
          className="swiper-button-prev-ts absolute left-0 top-1/2 -translate-y-1/2 z-10 
            bg-white hover:bg-gray-100 rounded-full p-2 shadow-lg 
            transition-all duration-200 hover:scale-110 active:scale-95
            disabled:opacity-50 disabled:cursor-not-allowed"
          aria-label="Previous slide"
        >
          <ChevronLeft className="w-6 h-6 text-gray-800" />
        </button>
        
        <button
          className="swiper-button-next-ts absolute right-0 top-1/2 -translate-y-1/2 z-10 
            bg-white hover:bg-gray-100 rounded-full p-2 shadow-lg 
            transition-all duration-200 hover:scale-110 active:scale-95
            disabled:opacity-50 disabled:cursor-not-allowed"
          aria-label="Next slide"
        >
          <ChevronRight className="w-6 h-6 text-gray-800" />
        </button>
      </div>
    </motion.div>
  );
};

export default TopSellers;