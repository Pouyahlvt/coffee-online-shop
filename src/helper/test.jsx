import React, { useState, useEffect, useRef } from 'react';

const SimpleSlideshow = () => {
  // Slides data
  const slides = [
    { 
      id: 1, 
      image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=1200&q=80',
      title: 'Beautiful Landscape'
    },
    { 
      id: 2, 
      image: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1200&q=80',
      title: 'Mountain View'
    },
    { 
      id: 3, 
      image: 'https://images.unsplash.com/photo-1465146344425-f00d5f5c8f07?w=1200&q=80',
      title: 'Forest Path'
    }
  ];

  const [currentSlide, setCurrentSlide] = useState(0);
  const timerRef = useRef(null);
  const [isAutoPlay, setIsAutoPlay] = useState(true);

  // Go to next slide
  const nextSlide = () => {
    setCurrentSlide(prev => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  // Go to previous slide
  const prevSlide = () => {
    setCurrentSlide(prev => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  // Go to specific slide
  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  // Toggle autoplay
  const toggleAutoPlay = () => {
    setIsAutoPlay(prev => !prev);
  };

  // Auto-play effect
  useEffect(() => {
    if (isAutoPlay) {
      timerRef.current = setInterval(() => {
        nextSlide();
      }, 5000);
    }

    // Cleanup function
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [isAutoPlay]);

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="w-full max-w-3xl">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800">React Slideshow</h1>
          <p className="text-gray-600 mt-2">Working example with all buttons functional</p>
        </div>

        {/* Slideshow Container */}
        <div className="relative bg-white rounded-xl shadow-2xl overflow-hidden">
          
          {/* Slide Image */}
          <div className="relative h-96">
            <img
              src={slides[currentSlide].image}
              alt={slides[currentSlide].title}
              className="w-full h-full object-cover"
            />
            
            {/* Slide Info */}
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
              <h2 className="text-2xl font-bold text-white">
                {slides[currentSlide].title}
              </h2>
              <p className="text-white/80">
                Slide {currentSlide + 1} of {slides.length}
              </p>
            </div>
          </div>

          {/* Navigation Buttons */}
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white w-10 h-10 rounded-full flex items-center justify-center transition-all"
            aria-label="Previous slide"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white w-10 h-10 rounded-full flex items-center justify-center transition-all"
            aria-label="Next slide"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>

          {/* Controls */}
          <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-4">
            {/* Play/Pause Button */}
            <button
              onClick={toggleAutoPlay}
              className="bg-white/90 hover:bg-white text-gray-800 px-4 py-2 rounded-full flex items-center space-x-2 transition-all shadow-lg"
            >
              {isAutoPlay ? (
                <>
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 9v6m4-6v6m7-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>Pause</span>
                </>
              ) : (
                <>
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>Play</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Dots Navigation */}
        <div className="flex justify-center space-x-3 mt-6">
          {slides.map((slide, index) => (
            <button
              key={slide.id}
              onClick={() => goToSlide(index)}
              className={`w-3 h-3 rounded-full transition-all ${
                currentSlide === index 
                  ? 'bg-blue-600 scale-125' 
                  : 'bg-gray-300 hover:bg-gray-400'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

        {/* Manual Navigation Buttons */}
        <div className="flex justify-center space-x-4 mt-8">
          <button
            onClick={prevSlide}
            className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-all flex items-center space-x-2"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span>Previous</span>
          </button>
          
          <button
            onClick={nextSlide}
            className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-all flex items-center space-x-2"
          >
            <span>Next</span>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        {/* Status */}
        <div className="mt-8 p-4 bg-white rounded-lg shadow">
          <h3 className="font-semibold text-gray-700 mb-2">Current Status:</h3>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div className="text-center p-3 bg-blue-50 rounded">
              <div className="text-gray-600">Current Slide</div>
              <div className="text-2xl font-bold text-blue-600">{currentSlide + 1}</div>
            </div>
            <div className="text-center p-3 bg-blue-50 rounded">
              <div className="text-gray-600">Auto-play</div>
              <div className={`text-2xl font-bold ${isAutoPlay ? 'text-green-600' : 'text-red-600'}`}>
                {isAutoPlay ? 'ON' : 'OFF'}
              </div>
            </div>
          </div>
        </div>

        {/* Instructions */}
        <div className="mt-6 text-center text-gray-600 text-sm">
          <p>All buttons are working! Try clicking on:</p>
          <div className="flex justify-center space-x-4 mt-2">
            <span className="px-3 py-1 bg-gray-100 rounded">← Previous</span>
            <span className="px-3 py-1 bg-gray-100 rounded">Next →</span>
            <span className="px-3 py-1 bg-gray-100 rounded">Dots below</span>
            <span className="px-3 py-1 bg-gray-100 rounded">Play/Pause</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SimpleSlideshow;