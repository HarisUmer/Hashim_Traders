import React from 'react';
import { CheckCircle, Users, Award, Clock, MapPin, Phone } from 'lucide-react';
import { useBusiness } from '../context/BusinessContext';
import { businesses } from '../data/businesses';

const AboutPage: React.FC = () => {
  const { isHashimTraders } = useBusiness();
  const business = businesses.hashim;

  const values = [
    {
      icon: <CheckCircle className="w-8 h-8 text-primary-600" />,
      title: "Quality Assurance",
      description: "We provide only the highest quality products and services to ensure your satisfaction and peace of mind."
    },
    {
      icon: <Users className="w-8 h-8 text-primary-600" />,
      title: "Customer Focus",
      description: "Our customers are at the heart of everything we do. We build lasting relationships based on trust and reliability."
    },
    {
      icon: <Award className="w-8 h-8 text-primary-600" />,
      title: "Expert Knowledge",
      description: "With years of experience in the industry, we offer expert advice and solutions tailored to your specific needs."
    },
    {
      icon: <Clock className="w-8 h-8 text-primary-600" />,
      title: "Timely Service",
      description: "We understand the importance of reliable power backup and provide prompt, efficient service when you need it most."
    }
  ];

  const milestones = [
    { year: "2009", title: "Company Founded", description: "Hashim Traders established in Gujranwala" },
    { year: "2012", title: "Service Expansion", description: "Expanded services to include solar solutions" },
    { year: "2015", title: "Product Diversification", description: "Added comprehensive battery solutions" },
    { year: "2018", title: "Market Leadership", description: "Became a trusted name in power backup solutions" },
    { year: "2023", title: "Innovation Focus", description: "Introduced advanced lithium battery technology" }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-primary-900 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6">About Hashim Traders</h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Your trusted partner in power backup solutions since 2009. We specialize in providing high-quality UPS systems, 
            solar inverters, and batteries for residential and commercial use.
          </p>
        </div>
        </div>

      {/* Company Overview */}
      <div className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Story</h2>
              <p className="text-lg text-gray-600 mb-6">
                Founded in 2009, Hashim Traders has been at the forefront of power backup solutions in Gujranwala. 
                What started as a small family business has grown into a trusted name in the industry, serving thousands 
                of satisfied customers across Pakistan.
              </p>
              <p className="text-lg text-gray-600 mb-6">
                Our journey began with a simple mission: to provide reliable, affordable power backup solutions to homes 
                and businesses. Over the years, we've expanded our expertise to include solar solutions, advanced battery 
                technology, and comprehensive maintenance services.
              </p>
              <p className="text-lg text-gray-600">
                Today, we continue to innovate and adapt to the changing needs of our customers, always maintaining the 
                high standards of quality and service that have made us a trusted partner for over a decade.
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Company Highlights</h3>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-primary-600" />
                  <span className="text-gray-700">Established in 2009</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-primary-600" />
                  <span className="text-gray-700">Serving Gujranwala and surrounding areas</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-primary-600" />
                  <span className="text-gray-700">Expert technicians and support staff</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-primary-600" />
                  <span className="text-gray-700">Wide range of products and services</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-primary-600" />
                  <span className="text-gray-700">Competitive pricing and quality assurance</span>
                </div>
              </div>
            </div>
          </div>
        </div>
                </div>

      {/* Our Values */}
      <div className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Values</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              These core values guide everything we do and help us maintain the highest standards of service and quality.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="text-center p-6">
                <div className="flex justify-center mb-4">
                  {value.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Timeline */}
      <div className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Journey</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Key milestones in our company's growth and development over the years.
            </p>
                </div>
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-1/2 transform -translate-x-px h-full w-0.5 bg-primary-200"></div>
            
            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <div key={index} className={`relative flex items-center ${index % 2 === 0 ? 'justify-start' : 'justify-end'}`}>
                  {/* Timeline dot */}
                  <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-primary-600 rounded-full border-4 border-white shadow-lg"></div>
                  
                  {/* Content */}
                  <div className={`w-5/12 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8 text-left'}`}>
                    <div className="bg-white p-6 rounded-lg shadow-lg">
                      <div className="text-2xl font-bold text-primary-600 mb-2">{milestone.year}</div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">{milestone.title}</h3>
                      <p className="text-gray-600">{milestone.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Team Section */}
      <div className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Team</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Meet the dedicated professionals who make Hashim Traders a trusted name in power backup solutions.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-32 h-32 bg-primary-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                <Users className="w-16 h-16 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Haji Ijaz Ahmed</h3>
              <p className="text-primary-600 font-medium">Founder & CEO</p>
              <p className="text-gray-600 mt-2">
              CEO Haji Ijaz Ahmed built the company with passion, honesty, and expert leadership, taking it to new heights through his dedication and vision.
                </p>
              </div>
            <div className="text-center">
              <div className="w-32 h-32 bg-primary-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                <Award className="w-16 h-16 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Technical Team</h3>
              <p className="text-primary-600 font-medium">Expert Technicians</p>
              <p className="text-gray-600 mt-2">
                Our certified technicians ensure professional installation, maintenance, and repair services for all power backup systems.
                  </p>
              </div>
            <div className="text-center">
              <div className="w-32 h-32 bg-primary-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                <CheckCircle className="w-16 h-16 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Support Staff</h3>
              <p className="text-primary-600 font-medium">Customer Service</p>
              <p className="text-gray-600 mt-2">
                Our dedicated support team is always ready to assist you with inquiries, quotes, and technical support.
              </p>
            </div>
          </div>
        </div>
              </div>
              
      {/* CTA Section */}
      <div className="py-16 bg-primary-900 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6">Ready to Get Started?</h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Contact us today to discuss your power backup needs and get expert advice from our experienced team.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={`tel:+92${business.phone}`}
              className="bg-white text-primary-900 px-8 py-3 rounded-lg font-medium hover:bg-gray-100 transition-colors flex items-center justify-center space-x-2"
            >
              <Phone className="w-5 h-5" />
              <span>Call Us Now</span>
            </a>
            <a
              href={`https://wa.me/92${business.phone.replace(/-/g, '')}?text=Hi! I would like to get a quote for your services.`}
              target="_blank"
              rel="noopener noreferrer"
              className="border-2 border-white text-white px-8 py-3 rounded-lg font-medium hover:bg-white hover:text-primary-900 transition-colors"
            >
              Get Free Quote
                </a>
              </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;