import React from "react";
import { FiShoppingCart, FiHeart } from "react-icons/fi";
import { getImgUrl } from "../../utils/getImgUrl";
import { useDispatch, useSelector } from "react-redux";
import { addToCart, addToWishlist } from "../../redux/features/cartSlice";

const BookCard = ({ book }) => {
  const dispatch = useDispatch();
  
  // Check if book is in wishlist
  const wishlistItems = useSelector((state) => state.cart.wishlistItems);
  const isInWishlist = wishlistItems.some(item => item._id === book._id);
  
  const handleAddToCart = (book) => {
    dispatch(addToCart(book));
  };
  
  const handleAddToWishlist = (book) => {
    dispatch(addToWishlist(book));
  };

  return (
    <div className="rounded-lg transition-all duration-300 hover:shadow-xl bg-white overflow-hidden border border-gray-100">
      <div className="flex flex-col sm:flex-row sm:items-center sm:h-72 gap-4 p-4">
        {/* Image Container */}
        <div className="sm:h-full sm:w-48 sm:flex-shrink-0 flex items-center justify-center relative">
          <a href="/" className="block h-full">
            <img
              src={`${getImgUrl(book?.coverImage)}`}
              alt={book?.title || "Book cover"}
              className="h-full w-full object-cover rounded-md cursor-pointer hover:scale-105 transition-transform duration-300 shadow-md"
            />
          </a>
          
          {/* Wishlist button positioned on image */}
          <button
            onClick={() => handleAddToWishlist(book)}
            className="absolute top-2 right-2 p-2 bg-white rounded-full shadow-lg hover:bg-red-50 transition-all duration-200 hover:scale-110 active:scale-95 group"
            aria-label="Add to wishlist"
          >
            <FiHeart 
              className={`w-5 h-5 transition-colors duration-200 ${
                isInWishlist 
                  ? 'fill-red-500 text-red-500' 
                  : 'text-gray-600 group-hover:text-red-500'
              }`}
            />
          </button>
        </div>

        {/* Content Container */}
        <div className="flex flex-col justify-between flex-1 py-2">
          <div>
            <a href="/">
              <h3 className="text-xl font-bold line-clamp-2">
                {book?.title || "Book Title"}
              </h3>
            </a>
            <p className="text-sm text-gray-500 mb-3">
              {book?.author || "Unknown Author"}
            </p>
            <p className="text-gray-600 mb-4 line-clamp-2 text-sm leading-relaxed">
              {book?.description || "Book Description"}
            </p>
          </div>

          {/* Price and Button Container */}
          <div className="mt-auto">
            <div className="flex items-center gap-2 mb-4">
              <p className="text-2xl font-bold text-gray-900">
                ${book?.newPrice || "80"}
              </p>
              {book?.oldPrice && (
                <p className="text-lg line-through text-gray-400">
                  ${book?.oldPrice}
                </p>
              )}
              {book?.oldPrice && book?.newPrice && (
                <span className="bg-red-100 text-red-600 text-xs font-semibold px-2 py-1 rounded-full">
                  {Math.round(
                    ((book.oldPrice - book.newPrice) / book.oldPrice) * 100
                  )}
                  % OFF
                </span>
              )}
            </div>

            <button
              onClick={() => handleAddToCart(book)}
              className="w-full sm:w-auto bg-primary hover:bg-secondary text-black hover:text-white font-semibold
                px-6 py-2.5 rounded-lg flex items-center justify-center gap-2
                transition-all duration-200 hover:shadow-lg hover:scale-105 active:scale-95 group"
            >
              <FiShoppingCart className="w-5 h-5 text-black group-hover:text-white transition-colors duration-200" />
              <span>Add to Cart</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookCard;