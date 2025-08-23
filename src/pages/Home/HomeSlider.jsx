import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react"; // arrows
import { homeSliderItems } from "../../constants/data";

const HomeSlider = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto slide every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      handleNext();
    }, 5000);

    return () => clearInterval(interval);
  }, [currentIndex]);

  const handlePrev = () => {
    setCurrentIndex(
      currentIndex === 0 ? homeSliderItems.length - 1 : currentIndex - 1
    );
  };

  const handleNext = () => {
    setCurrentIndex(
      currentIndex === homeSliderItems.length - 1 ? 0 : currentIndex + 1
    );
  };

  return (
    <div className="relative w-full max-w-5xl mx-auto overflow-hidden rounded-2xl shadow-2xl">
      {/* Slider Content */}
      <div className="relative h-[500px]">
        <AnimatePresence>
          <motion.img
            key={homeSliderItems[currentIndex].poster}
            src={homeSliderItems[currentIndex].poster}
            alt={homeSliderItems[currentIndex].title}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.8 }}
            className="absolute w-full h-full object-cover rounded-2xl border-2 border-[#1e1e1e]"
          />
        </AnimatePresence>

        {/* Overlay Info */}
        <motion.div
          key={homeSliderItems[currentIndex].title}
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="absolute bottom-0 w-full p-6 bg-gradient-to-t from-black/70 via-black/20 to-transparent rounded-b-2xl"
        >
          <div className="flex items-center justify-between absolute top-4 left-6 right-6">
            <h2 className="text-2xl font-bold text-white">
              {homeSliderItems[currentIndex].title}
            </h2>
            <p>{homeSliderItems[currentIndex].type}</p>
          </div>
          <p className="text-gray-200">{homeSliderItems[currentIndex].description}</p>
          <p className="text-sm text-yellow-400 mt-1">
            ⭐ {homeSliderItems[currentIndex].rating}
          </p>
        </motion.div>
      </div>

      {/* Left & Right Arrows */}
      <button
        onClick={handlePrev}
        className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black/40 p-2 rounded-full text-white hover:bg-black/70"
      >
        <ChevronLeft size={28} />
      </button>
      <button
        onClick={handleNext}
        className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black/40 p-2 rounded-full text-white hover:bg-black/70"
      >
        <ChevronRight size={28} />
      </button>

      {/* Indicators */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2">
        {homeSliderItems.map((_, index) => (
          <motion.div
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`h-2 rounded-full cursor-pointer transition-all duration-500 ${currentIndex === index ? "w-6 bg-blue-500" : "w-2 bg-gray-400"
              }`}
            whileHover={{ scale: 1.2 }}
          ></motion.div>
        ))}
      </div>
    </div>
  );
};

export default HomeSlider;
