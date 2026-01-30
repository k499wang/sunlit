import React from 'react';
import Link from 'next/link';

const Hero = () => {
  return (
    <div>
      {/* Breadcrumb */}
      <div className="bg-white py-3 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <nav className="flex items-center space-x-2 text-sm">
            <Link href="/" className="text-sun-blue hover:underline">Home</Link>
            <span className="text-gray-400">/</span>
            <Link href="#" className="text-sun-blue hover:underline">Insurance</Link>
            <span className="text-gray-400">/</span>
            <span className="text-gray-600">Life insurance</span>
          </nav>
        </div>
      </div>

      {/* Hero Section - Full width strip */}
      <div className="relative flex flex-row w-full min-h-[400px] lg:min-h-[450px]">
        {/* Gray left edge */}
        <div className="hidden lg:block w-[8%] bg-[#e8e5df]"></div>

        {/* Cream content section */}
        <div className="w-full lg:w-[35%] bg-[#fdf8ed] flex items-center">
          <div className="px-8 md:px-12 lg:px-10 py-12 lg:py-16">
            <h1 className="text-3xl md:text-4xl lg:text-[2.75rem] font-serif text-sun-blue leading-tight mb-4">
              <span className="relative inline-block">
                Life insurance
                <span className="absolute bottom-1 left-0 w-full h-3 bg-sun-yellow -z-10"></span>
              </span>
            </h1>
            <p className="text-base text-sun-grey-text mb-8 leading-relaxed">
              Financially protect your loved ones with the right insurance plan.
            </p>
            <button className="bg-sun-yellow text-sun-blue font-bold px-6 py-3 hover:bg-sun-yellow-hover transition-colors">
              Get life insurance
            </button>
          </div>
        </div>

        {/* Right Image Section */}
        <div className="hidden lg:block lg:w-[57%] relative">
          <img
            src="https://images.unsplash.com/photo-1511895426328-dc8714191300?q=80&w=2070&auto=format&fit=crop"
            alt="Happy family together"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />

          {/* Sun Life Badge - positioned in top right corner */}
          <div className="absolute top-4 right-4 z-20">
            <svg width="40" height="40" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="opacity-90">
              <circle cx="30" cy="30" r="30" fill="#EAAB00"/>
              <circle cx="30" cy="30" r="12" fill="#EAAB00" stroke="#00396c" strokeWidth="2"/>
              <line x1="30" y1="4" x2="30" y2="14" stroke="#00396c" strokeWidth="2"/>
              <line x1="30" y1="46" x2="30" y2="56" stroke="#00396c" strokeWidth="2"/>
              <line x1="4" y1="30" x2="14" y2="30" stroke="#00396c" strokeWidth="2"/>
              <line x1="46" y1="30" x2="56" y2="30" stroke="#00396c" strokeWidth="2"/>
              <line x1="11" y1="11" x2="17.4" y2="17.4" stroke="#00396c" strokeWidth="2"/>
              <line x1="42.6" y1="42.6" x2="49" y2="49" stroke="#00396c" strokeWidth="2"/>
              <line x1="11" y1="49" x2="17.4" y2="42.6" stroke="#00396c" strokeWidth="2"/>
              <line x1="42.6" y1="17.4" x2="49" y2="11" stroke="#00396c" strokeWidth="2"/>
            </svg>
          </div>
        </div>
      </div>

      {/* Reviewed By Section */}
      <div className="bg-white py-6 px-4 sm:px-6 lg:px-8 border-b border-gray-100">
        <div className="max-w-7xl mx-auto">
          <p className="text-sm text-sun-grey-text">
            Reviewed by <Link href="#" className="text-sun-blue hover:underline font-medium">Catherine Malone</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Hero;
