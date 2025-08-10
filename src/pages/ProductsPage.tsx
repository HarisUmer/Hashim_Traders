import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import ProductSlideshow from '../components/products/ProductSlideshow';
import hashimProducts from '../data/hashim-products.json';
import { businesses } from '../data/businesses';

const ProductsPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-16">
      <div className="container mx-auto px-4">
        <div className="section-title">
          <h2>Our Products</h2>
          <p>Premium power backup solutions for residential and commercial use</p>
        </div>

        {/* Main Product Slideshow */}
        <div className="mt-12">
          <ProductSlideshow products={hashimProducts} />
        </div>

        {/* Product Grid */}
        <div className="mt-16">
          <h3 className="text-2xl font-bold text-center mb-8 text-gray-800">All Products</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {hashimProducts.map((product) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="card overflow-hidden bg-white rounded-lg shadow-md"
              >
                <div className="relative h-48 bg-gray-100 p-4 flex items-center justify-center">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-full object-contain"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-2">{product.name}</h3>
                  <p className="text-gray-600 mb-4">{product.description}</p>
                  <div className="space-y-2">
                    {product.features.map((feature, index) => (
                      <div key={index} className="flex items-center text-sm text-gray-600">
                        <span className="w-2 h-2 bg-primary-500 rounded-full mr-2"></span>
                        {feature}
                      </div>
                    ))}
                  </div>
                  <a
                    href={`https://wa.me/92${businesses.hashim.phone.replace(/-/g, '')}?text=Hi! I would like to get a quote for your services.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary w-full mt-6"
                  >
                    Get a Quote
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductsPage;