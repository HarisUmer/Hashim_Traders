import React, { useState, useEffect } from 'react';

interface GalleryItem {
  id: number;
  image: string;
  title: string;
  description: string;
}

interface GallerySlideshowProps {
  items: GalleryItem[];
  autoPlay?: boolean;
  interval?: number;
}

const GallerySlideshow: React.FC<GallerySlideshowProps> = ({ 
  items, 
  autoPlay = true, 
  interval = 3000 
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (!autoPlay || isHovered) return;

    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % items.length);
    }, interval);

    return () => clearInterval(timer);
  }, [autoPlay, interval, items.length, isHovered]);

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  const goToPrevious = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + items.length) % items.length);
  };

  const goToNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % items.length);
  };

  if (!items || items.length === 0) {
    return <div className="text-center text-gray-500">No gallery items available</div>;
  }

  return (
    <div className="relative w-full max-w-4xl mx-auto">
      {/* Main Image Display */}
      <div 
        className="relative aspect-video bg-gray-100 rounded-lg overflow-hidden shadow-lg"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <img
          src={items[currentIndex].image}
          alt={items[currentIndex].title}
          className="w-full h-full object-contain transition-opacity duration-500"
        />
        
        {/* Hover Description Overlay */}
        <div className={`absolute inset-0 bg-black bg-opacity-50 text-white p-6 flex flex-col justify-end transition-opacity duration-300 ${
          isHovered ? 'opacity-100' : 'opacity-0'
        }`}>
          <h3 className="text-2xl font-bold mb-2">{items[currentIndex].title}</h3>
          <p className="text-lg">{items[currentIndex].description}</p>
        </div>

        {/* Navigation Arrows */}
        <button
          onClick={goToPrevious}
          className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-80 hover:bg-opacity-100 text-gray-800 p-2 rounded-full shadow-lg transition-all duration-200 hover:scale-110"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        
        <button
          onClick={goToNext}
          className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-80 hover:bg-opacity-100 text-gray-800 p-2 rounded-full shadow-lg transition-all duration-200 hover:scale-110"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      {/* Thumbnail Navigation */}
      <div className="flex justify-center space-x-2 mt-4">
        {items.map((item, index) => (
          <button
            key={item.id}
            onClick={() => goToSlide(index)}
            className={`w-16 h-16 rounded-lg overflow-hidden border-2 transition-all duration-200 ${
              index === currentIndex 
                ? 'border-primary-500 scale-110 shadow-lg' 
                : 'border-gray-300 hover:border-primary-300'
            }`}
          >
            <img
              src={item.image}
              alt={item.title}
              className="w-full h-full object-contain"
            />
          </button>
        ))}
      </div>

      {/* Image Counter */}
      <div className="text-center mt-2 text-sm text-gray-600">
        {currentIndex + 1} of {items.length}
      </div>
    </div>
  );
};

export default GallerySlideshow;
