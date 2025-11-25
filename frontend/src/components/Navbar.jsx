import React, { useState } from "react";
import { href, Link } from "react-router-dom";
import { GiWhiteBook } from "react-icons/gi";
import { IoIosSearch } from "react-icons/io";
import { FiUser, FiHeart, FiShoppingBag } from "react-icons/fi";
import { motion } from "framer-motion";
import { useSelector } from "react-redux";

const Navbar = () => {
  const currentUser = false;
  const [isDropDownOpen, setIsDropDownOpen] = useState(false);
  const navigation = [
    { name: "Dashboard", href: "/dashboard" },
    { name: "Orders", href: "/orders" },
    { name: "Cart", href: "/cart" },
    { name: "Checkout", href: "/checkout" },
  ];
  const cartItems = useSelector((state) => state.cart.cartItems);
  const wishlistItems = useSelector((state) => state.cart.wishlistItems);
  return (
    <motion.header
      className="bg-white   sticky top-0 z-50"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav className="flex justify-between items-center py-4 lg:py-6">
          {/* Left Section - Logo & Search */}
          <div className="flex items-center space-x-8 flex-1">
            {/* Logo */}
            <div className="flex-shrink-0">
              <Link to="/" className="flex items-center space-x-2 group">
                <GiWhiteBook className="h-8 w-8 lg:h-10 lg:w-10 text-primary group-hover:text-secondary transition-colors duration-200" />
                <span className="hidden sm:block text-xl lg:text-2xl font-primary font-bold text-gray-800 hover:text-secondary transition-colors duration-200">
                  BookStore
                </span>
              </Link>
            </div>

            {/* Search Bar */}
            <div className="flex-1 max-w-lg hidden md:block">
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <IoIosSearch className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type="text"
                  placeholder="Search books, authors . . ."
                  className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-200 placeholder-gray-500"
                />
              </div>
            </div>
          </div>

          {/* Mobile Search Button */}
          <div className="md:hidden mx-4">
            <button className="p-2 text-gray-600 hover:text-primary transition-colors duration-200">
              <IoIosSearch className="h-6 w-6" />
            </button>
          </div>

          {/* Right Section - Navigation Items */}
          <div className="flex items-center space-x-4 lg:space-x-6">
            {/* Navigation Links - Hidden on mobile */}

            {/* Action Icons */}
            <div className="flex items-center space-x-3 lg:space-x-4">
              {/* Wishlist */}
              <Link to={"/wishlist"}>
                <button className="p-2 text-gray-600 hover:text-secondary transition-colors duration-200 relative group">
                  <FiHeart className="h-5 w-5 lg:h-6 lg:w-6" />
                  {wishlistItems.length > 0 && (
                    <span className="absolute -top-2 -right-2 bg-favorite text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-bold">
                      {wishlistItems.length}
                    </span>
                  )}
                  <span className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-1 bg-gray-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap">
                    Wishlist
                  </span>
                </button>
              </Link>

              {/* Shopping Cart */}
              <Link to={"/cart"}>
                <button className="p-2 text-gray-600 hover:text-secondary transition-colors duration-200 relative group">
                  <FiShoppingBag className="h-5 w-5 lg:h-6 lg:w-6" />
                  {cartItems.length > 0 && (
                    <span className="absolute -top-2 -right-2 bg-favorite text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-bold">
                      {cartItems.length}
                    </span>
                  )}

                  <span className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-1 bg-gray-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap">
                    Cart
                  </span>
                </button>
              </Link>

              {/* User Account */}
              <div className="relative">
                {currentUser ? (
                  <button
                    className="p-2 text-gray-600 hover:text-secondary transition-colors duration-200 relative group"
                    onClick={() => setIsDropDownOpen(!isDropDownOpen)}
                  >
                    <FiUser className="h-5 w-5 lg:h-6 lg:w-6" />
                    <span className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-1 bg-gray-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap">
                      Account
                    </span>
                  </button>
                ) : (
                  <Link to="/login">
                    <button className="bg-primary px-8 py-2 rounded-lg text-base font-secondary font-bold text-gray-800 hover:bg-secondary hover:text-white hover:shadow-lg hover:scale-105 transform transition-all duration-300 ease-in-out cursor-pointer sm:block">
                      Sign In
                    </button>
                  </Link>
                )}

                {/* Dropdown Menu */}
                {isDropDownOpen && (
                  <div className="absolute right-0 mt-3 w-56 bg-white rounded-xl shadow-2xl border border-gray-100 py-2 z-50 transform opacity-100 scale-100 transition-all duration-200 ease-out">
                    {/* User Info Section */}
                    <div className="px-4 py-3 border-b border-gray-100">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                          <FiUser className="w-5 h-5 text-gray-800" />
                        </div>
                        <div>
                          <p className="text-sm font-secondary font-semibold text-gray-800">
                            John Doe
                          </p>
                          <p className="text-xs text-gray-500">
                            john@example.com
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Navigation Items */}
                    <div className="py-2">
                      <ul className="space-y-1">
                        {navigation.map((item) => (
                          <li key={item.name}>
                            <Link
                              to={item.href}
                              className="flex items-center px-4 py-2.5 text-sm font-secondary text-gray-700 hover:bg-gray-50 hover:text-secondary transition-colors duration-150 group"
                              onClick={() => setIsDropDownOpen(false)}
                            >
                              <span className="flex-1">{item.name}</span>
                              {/* Optional arrow indicator */}
                              <svg
                                className="w-3 h-3 text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity duration-150"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={2}
                                  d="M9 5l7 7-7 7"
                                />
                              </svg>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Divider */}
                    <div className="border-t border-gray-100 my-2"></div>

                    {/* Logout Section */}
                    <div className="py-1">
                      <button
                        onClick={() => {
                          console.log("Logout clicked");
                          setIsDropDownOpen(false);
                        }}
                        className="w-full flex items-center px-4 py-2.5 text-sm font-secondary text-red-600 hover:bg-red-50 hover:text-red-700 transition-colors duration-150 group"
                      >
                        <svg
                          className="w-4 h-4 mr-3"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                          />
                        </svg>
                        <span>Sign Out</span>
                      </button>
                    </div>
                  </div>
                )}

                {/* Backdrop to close dropdown when clicking outside */}
                {isDropDownOpen && (
                  <div
                    className="fixed inset-0 z-40"
                    onClick={() => setIsDropDownOpen(false)}
                  ></div>
                )}
              </div>
            </div>
          </div>
        </nav>

        {/* Mobile Search Bar */}
        <div className="md:hidden pb-4">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <IoIosSearch className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Search books..."
              className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-200 placeholder-gray-500"
            />
          </div>
        </div>
      </div>
    </motion.header>
  );
};

export default Navbar;
