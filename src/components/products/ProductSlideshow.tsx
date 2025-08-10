import React, { useState, useEffect } from 'react';

interface ProductItem {
  id: number;
  name: string;
  description: string;
  image: string;
  features: string[];
  additionalImages?: string[];
}

interface ProductSlideshowProps {
  products: ProductItem[];
  autoPlay?: boolean;
  interval?: number;
}

const ProductSlideshow: React.FC<ProductSlideshowProps> = ({ 
  products, 
  autoPlay = true, 
  interval = 4000 
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (!autoPlay || isHovered) return;

    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % products.length);
      setCurrentImageIndex(0); // Reset image index when changing products
    }, interval);

    return () => clearInterval(timer);
  }, [autoPlay, interval, products.length, isHovered]);

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
    setCurrentImageIndex(0); // Reset image index when changing products
  };

  const goToPrevious = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + products.length) % products.length);
    setCurrentImageIndex(0); // Reset image index when changing products
  };

  const goToNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % products.length);
    setCurrentImageIndex(0); // Reset image index when changing products
  };

  const goToPreviousImage = () => {
    const currentProduct = products[currentIndex];
    if (currentProduct.additionalImages && currentProduct.additionalImages.length > 0) {
      const allImages = [currentProduct.image, ...currentProduct.additionalImages];
      setCurrentImageIndex((prevIndex) => (prevIndex - 1 + allImages.length) % allImages.length);
    }
  };

  const goToNextImage = () => {
    const currentProduct = products[currentIndex];
    if (currentProduct.additionalImages && currentProduct.additionalImages.length > 0) {
      const allImages = [currentProduct.image, ...currentProduct.additionalImages];
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % allImages.length);
    }
  };

  if (!products || products.length === 0) {
    return <div className="text-center text-gray-500">No products available</div>;
  }

  const currentProduct = products[currentIndex];
  const allImages = currentProduct.additionalImages 
    ? [currentProduct.image, ...currentProduct.additionalImages]
    : [currentProduct.image];
  const currentImage = allImages[currentImageIndex];

  return (
    <div className="relative w-full max-w-6xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        {/* Product Image */}
        <div 
          className="relative aspect-square bg-gray-100 rounded-lg overflow-hidden shadow-lg"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <img
            src={currentImage}
            alt={currentProduct.name}
            className="w-full h-full object-contain transition-opacity duration-500"
          />
          
          {/* Hover Description Overlay */}
          <div className={`absolute inset-0 bg-black bg-opacity-60 text-white p-6 flex flex-col justify-center transition-opacity duration-300 ${
            isHovered ? 'opacity-100' : 'opacity-0'
          }`}>
            <h3 className="text-xl font-bold mb-3">{currentProduct.name}</h3>
            <p className="text-sm leading-relaxed">{currentProduct.description}</p>
          </div>

          {/* Product Navigation Arrows */}
          <button
            onClick={goToPrevious}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-80 hover:bg-opacity-100 text-gray-800 p-2 rounded-full shadow-lg transition-all duration-200 hover:scale-110"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          
          <button
            onClick={goToNext}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-80 hover:bg-opacity-100 text-gray-800 p-2 rounded-full shadow-lg transition-all duration-200 hover:scale-110"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>

          {/* Image Navigation Arrows (only show if product has multiple images) */}
          {currentProduct.additionalImages && currentProduct.additionalImages.length > 0 && (
            <>
              <button
                onClick={goToPreviousImage}
                className="absolute left-4 top-1/4 transform -translate-y-1/2 bg-blue-500 bg-opacity-80 hover:bg-opacity-100 text-white p-2 rounded-full shadow-lg transition-all duration-200 hover:scale-110"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              
              <button
                onClick={goToNextImage}
                className="absolute right-4 top-1/4 transform -translate-y-1/2 bg-blue-500 bg-opacity-80 hover:bg-opacity-100 text-white p-2 rounded-full shadow-lg transition-all duration-200 hover:scale-110"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </>
          )}
        </div>

        {/* Product Details */}
        <div className="space-y-4">
          <h2 className="text-3xl font-bold text-gray-900">{currentProduct.name}</h2>
          <p className="text-lg text-gray-600 leading-relaxed">{currentProduct.description}</p>
          
          <div className="space-y-3">
            <h3 className="text-xl font-semibold text-gray-800">Key Features:</h3>
            <ul className="space-y-2">
              {currentProduct.features.map((feature, index) => (
                <li key={index} className="flex items-start space-x-3">
                  <svg className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span className="text-gray-700">{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Product Thumbnail Navigation */}
      <div className="flex justify-center space-x-3 mt-8">
        {products.map((product, index) => (
          <button
            key={product.id}
            onClick={() => goToSlide(index)}
            className={`w-20 h-20 rounded-lg overflow-hidden border-2 transition-all duration-200 ${
              index === currentIndex 
                ? 'border-primary-500 scale-110 shadow-lg' 
                : 'border-gray-300 hover:border-primary-300'
            }`}
          >
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-contain"
            />
          </button>
        ))}
      </div>

      {/* Image Thumbnail Navigation (only show if current product has multiple images) */}
      {currentProduct.additionalImages && currentProduct.additionalImages.length > 0 && (
        <div className="flex justify-center space-x-3 mt-4">
          {allImages.map((image, index) => (
            <button
              key={index}
              onClick={() => setCurrentImageIndex(index)}
              className={`w-16 h-16 rounded-lg overflow-hidden border-2 transition-all duration-200 ${
                index === currentImageIndex 
                  ? 'border-blue-500 scale-110 shadow-lg' 
                  : 'border-gray-300 hover:border-blue-300'
              }`}
            >
              <img
                src={image}
                alt={`${currentProduct.name} - Image ${index + 1}`}
                className="w-full h-full object-contain"
              />
            </button>
          ))}
        </div>
      )}

      {/* Product Counter */}
      <div className="text-center mt-4 text-sm text-gray-600">
        {currentIndex + 1} of {products.length}
        {currentProduct.additionalImages && currentProduct.additionalImages.length > 0 && (
          <span className="ml-4 text-blue-600">
            • Image {currentImageIndex + 1} of {allImages.length}
          </span>
        )}
      </div>
    </div>
  );
};

export default ProductSlideshow;
