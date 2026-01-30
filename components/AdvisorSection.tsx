import React from 'react';
import Button from './Button';
import { UserCheck } from 'lucide-react';

const AdvisorSection = () => {
  return (
    <section className="bg-sun-grey-light py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-sun-blue rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row">
          <div className="md:w-1/2 p-8 md:p-12 lg:p-16 flex flex-col justify-center text-white">
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-sun-yellow p-2 rounded-full text-sun-blue">
                <UserCheck size={24} />
              </div>
              <span className="font-bold text-sun-yellow tracking-wide uppercase text-sm">Expert Advice</span>
            </div>
            
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              You're not alone. An advisor can help.
            </h2>
            <p className="text-lg text-white/90 mb-8 leading-relaxed">
              Navigating your financial future doesn't have to be a solo journey. Our advisors are here to understand your goals and help you build a plan to achieve them.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button variant="primary">
                Find an advisor
              </Button>
            </div>
          </div>
          
          <div className="md:w-1/2 relative min-h-[300px]">
            <img 
              src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=2069&auto=format&fit=crop" 
              alt="Professional advisor helping a client"
              className="absolute inset-0 w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AdvisorSection;
