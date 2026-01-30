'use client';

import { useState } from 'react';

interface AgeInputProps {
  onSubmit: (age: number) => void;
}

const AgeInput = ({ onSubmit }: AgeInputProps) => {
  const [age, setAge] = useState<string>('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const ageNum = parseInt(age);
    if (ageNum >= 18 && ageNum <= 80) {
      onSubmit(ageNum);
    }
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center bg-white">
      <div className="max-w-xl w-full mx-auto px-6 py-16 text-center">
        {/* Prospr Logo */}
        <div className="mb-12">
          <div className="inline-flex items-center gap-2 mb-2">
            <svg width="32" height="32" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="30" cy="30" r="30" fill="#EAAB00"/>
              <circle cx="30" cy="30" r="10" fill="#EAAB00" stroke="#00396c" strokeWidth="2"/>
              <line x1="30" y1="6" x2="30" y2="16" stroke="#00396c" strokeWidth="2"/>
              <line x1="30" y1="44" x2="30" y2="54" stroke="#00396c" strokeWidth="2"/>
              <line x1="6" y1="30" x2="16" y2="30" stroke="#00396c" strokeWidth="2"/>
              <line x1="44" y1="30" x2="54" y2="30" stroke="#00396c" strokeWidth="2"/>
            </svg>
            <span className="text-xl font-bold text-sun-blue">Prospr</span>
          </div>
          <p className="text-sm text-gray-400">by Sun Life</p>
        </div>

        {/* Main Heading */}
        <h1 className="text-4xl md:text-5xl font-serif text-sun-blue leading-tight mb-6">
          <span className="relative inline-block">
            Life insurance
            <span className="absolute bottom-1 left-0 w-full h-3 bg-sun-yellow -z-10"></span>
          </span>
          <br />
          <span className="text-3xl md:text-4xl text-sun-grey-text font-normal">made simple</span>
        </h1>

        <p className="text-lg text-sun-grey-text mb-12 max-w-md mx-auto">
          See how much you could save by protecting your family today.
        </p>

        {/* Age Input */}
        <form onSubmit={handleSubmit} className="max-w-xs mx-auto">
          <div className="mb-6">
            <label htmlFor="age" className="block text-sm font-medium text-sun-grey-text mb-3">
              What's your age?
            </label>
            <input
              type="number"
              id="age"
              value={age}
              onChange={(e) => setAge(e.target.value)}
              placeholder="30"
              min="18"
              max="80"
              className="w-full px-6 py-4 text-center text-2xl font-bold border-2 border-gray-200 rounded-lg focus:outline-none focus:border-sun-yellow transition-colors"
              required
            />
          </div>
          <button
            type="submit"
            className="w-full bg-sun-yellow text-sun-blue font-bold px-6 py-4 rounded-lg hover:bg-sun-yellow-hover transition-colors text-lg"
          >
            Get my quote
          </button>
        </form>

        {/* Trust badges */}
        <div className="mt-16 pt-8 border-t border-gray-100">
          <div className="flex items-center justify-center gap-8 text-sm text-gray-400">
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
              <span>Secure</span>
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>2 min</span>
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <span>No obligation</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AgeInput;
