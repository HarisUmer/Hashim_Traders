import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Battery, Zap, Shield, Clock } from 'lucide-react';
import { useBusiness } from '../../context/BusinessContext';
import { businesses } from '../../data/businesses';

const Hero: React.FC = () => {
  const { isHashimTraders } = useBusiness();
  const business = businesses.hashim;
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Gallery images for slideshow
  const galleryImages = [
    '/assets/gallery/IMG_1813.PNG',
    '/assets/gallery/IMG_1817.PNG',
    '/assets/gallery/IMG_2612.jpg',
    '/assets/gallery/IMG_2609.JPG',
    '/assets/gallery/IMG_2606.JPG',
    '/assets/gallery/IMG_2605.JPG',
    '/assets/gallery/IMG_2604.JPG',
    '/assets/gallery/IMG_2597.JPG'
  ];

  // Auto-play slideshow effect
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % galleryImages.length);
    }, 3000); // Change image every 3 seconds

    return () => clearInterval(interval);
  }, [galleryImages.length]);

  const features = [
    {
      icon: <Battery className="w-6 h-6" />,
      title: "Quality Products",
      description: "Premium UPS systems and batteries from trusted brands"
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: "Expert Installation",
      description: "Professional setup and configuration by certified technicians"
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: "Warranty Support",
      description: "Comprehensive warranty and after-sales support"
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: "24/7 Support",
      description: "Round-the-clock technical support and emergency services"
    }
  ];

  return (
    <section className="relative bg-gradient-to-br from-primary-900 via-primary-800 to-primary-900 text-white overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}></div>
      </div>

      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
                Your Trusted{' '}
                <span className="text-primary-200">Power Backup</span>{' '}
                Solutions Provider
              </h1>
              <p className="text-xl text-gray-300 leading-relaxed">
                {business.description}
              </p>
            </div>

            {/* Features */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {features.map((feature, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <div className="flex-shrink-0 w-8 h-8 bg-primary-700 rounded-lg flex items-center justify-center text-primary-200">
                    {feature.icon}
                  </div>
                  <div>
                    <h3 className="font-semibold text-white">{feature.title}</h3>
                    <p className="text-sm text-gray-300">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href={`https://wa.me/92${business.phone.replace(/-/g, '')}?text=Hi! I would like to get a quote for your services.`}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-primary-500 hover:bg-primary-400 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 flex items-center justify-center space-x-2 group"
              >
                <span>Get Free Quote</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href={`tel:+92${business.phone}`}
                className="border-2 border-white text-white hover:bg-white hover:text-primary-900 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300"
              >
                Call Now
              </a>
            </div>

            {/* Trust Indicators */}
            <div className="flex items-center space-x-6 pt-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary-200">14+</div>
                <div className="text-sm text-gray-300">Years Experience</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary-200">1000+</div>
                <div className="text-sm text-gray-300">Happy Customers</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary-200">24/7</div>
                <div className="text-sm text-gray-300">Support</div>
              </div>
            </div>
          </div>

          {/* Hero Image Slideshow */}
          <div className="relative">
            <div className="relative z-10">
              <div className="relative w-full h-96 rounded-lg shadow-2xl overflow-hidden">
                {galleryImages.map((image, index) => (
                  <img
                    key={index}
                    src={image}
                    alt={`Gallery Image ${index + 1}`}
                    className={`absolute inset-0 w-full h-full object-contain transition-opacity duration-1000 ${
                      index === currentImageIndex ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                ))}
                
                {/* Slideshow Progress Bar */}
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-black bg-opacity-30">
                  <div 
                    className="h-full bg-primary-400 transition-all duration-300 ease-linear"
                    style={{ 
                      width: `${((currentImageIndex + 1) / galleryImages.length) * 100}%` 
                    }}
                  ></div>
                </div>

                {/* Image Counter */}
                <div className="absolute top-4 right-4 bg-black bg-opacity-50 text-white px-3 py-1 rounded-full text-sm">
                  {currentImageIndex + 1} / {galleryImages.length}
                </div>
              </div>
            </div>
            
            {/* Floating Elements */}
            <div className="absolute -top-4 -right-4 bg-white text-primary-900 p-4 rounded-lg shadow-lg">
              <div className="text-center">
                <div className="text-2xl font-bold">14+</div>
                <div className="text-sm">Years</div>
              </div>
            </div>
            
            <div className="absolute -bottom-4 -left-4 bg-primary-500 text-white p-4 rounded-lg shadow-lg">
              <div className="text-center">
                <div className="text-2xl font-bold">100%</div>
                <div className="text-sm">Quality</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Wave Separator */}
      <div className="absolute bottom-0 left-0 w-full">
        <svg
          className="w-full h-16 text-white"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
          <path
            d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-31.76,206.8-58.46,73.84-28.2,138.54,16.88,218.2,35.26,69.19,18,138.54,24.88,218.2,16.88,79.66-7.93,154.54-31.69,218.2-47.95,63.66-16.26,138.54,9.27,218.2,31.76,79.66,22.49,154.54,42.82,218.2,46.29V120H0Z"
            fill="currentColor"
          />
        </svg>
      </div>
    </section>
  );
};

export default Hero;