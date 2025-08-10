import React from 'react';
import { Link } from 'react-router-dom';
import { businesses } from '../data/businesses';
import hashimLogo from '../assets/logo/HashimTraders_logo.png';

const LandingPage: React.FC = () => {
  const hashim = businesses.hashim;

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-primary-100">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="container mx-auto px-4 py-6">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-3">
              <img src={hashimLogo} alt="Hashim Traders Logo" className="h-12" />
              <h1 className="text-2xl font-bold text-primary-900">Hashim Traders</h1>
            </div>
            <Link
              to="/hashim"
              className="bg-primary-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-primary-700 transition-colors"
            >
              Visit Hashim Traders
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Welcome to <span className="text-primary-600">Hashim Traders</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Your trusted partner in power backup solutions since 2009. We specialize in providing high-quality UPS systems, 
            solar inverters, and batteries for residential and commercial use.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/hashim"
              className="bg-primary-600 text-white px-8 py-4 rounded-lg font-medium hover:bg-primary-700 transition-colors text-lg"
            >
              Explore Hashim Traders
            </Link>
            <a
              href={`tel:+92${hashim.phone}`}
              className="border-2 border-primary-600 text-primary-600 px-8 py-4 rounded-lg font-medium hover:bg-primary-600 hover:text-white transition-colors text-lg"
            >
              Call Now
            </a>
          </div>
        </div>
      </section>

      {/* Business Cards */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
            Our Business
          </h2>
          
          <div className="max-w-4xl mx-auto">
            {/* Hashim Traders Card */}
            <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
              <div className="flex items-center mb-6">
                <img src={hashimLogo} alt="Hashim Traders Logo" className="h-12 mr-3" />
                <h2 className="text-2xl font-bold text-primary-800">{hashim.name}</h2>
              </div>
              
              <p className="text-gray-700 mb-6">
                {hashim.description}
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <h3 className="font-semibold text-gray-900 mb-3">Our Services:</h3>
                  <ul className="space-y-2">
                    {hashim.services.items.map((service, index) => (
                      <li key={index} className="flex items-center text-gray-700">
                        <span className="w-2 h-2 bg-primary-500 rounded-full mr-3"></span>
                        {service}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-3">Contact Information:</h3>
                  <p className="text-gray-700">{hashim.contactPerson}</p>
                  <p className="text-gray-700">📞 {hashim.phone}</p>
                  <a
                    href={hashim.socialMedia.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary-600 hover:underline"
                  >
                    Visit our Facebook page
                  </a>
                </div>
              </div>
              
              <div className="text-center">
                <Link
                  to="/hashim"
                  className="bg-primary-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-primary-700 transition-colors"
                >
                  Visit Hashim Traders
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
            Why Choose Hashim Traders?
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Quality Products</h3>
              <p className="text-gray-600">
                We offer only the highest quality UPS systems, solar inverters, and batteries from trusted brands.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Expert Service</h3>
              <p className="text-gray-600">
                Our experienced technicians provide professional installation, maintenance, and repair services.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Reliable Support</h3>
              <p className="text-gray-600">
                We provide ongoing support and maintenance to ensure your power backup systems work flawlessly.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary-900 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6">Ready to Get Started?</h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Contact us today to discuss your power backup needs and get expert advice from our experienced team.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/hashim"
              className="bg-white text-primary-900 px-8 py-4 rounded-lg font-medium hover:bg-gray-100 transition-colors text-lg"
            >
              Visit Hashim Traders
            </Link>
            <a
              href={`tel:+92${hashim.phone}`}
              className="border-2 border-white text-white px-8 py-4 rounded-lg font-medium hover:bg-white hover:text-primary-900 transition-colors text-lg"
            >
              Call Now
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="container mx-auto px-4 text-center">
          <p>&copy; {new Date().getFullYear()} Hashim Traders. All rights reserved.</p>
          <p className="text-gray-400 mt-2">
            Main Sui Gas Road, Near Street #07, Gujranwala, 50250, Pakistan
          </p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;