'use client';

import { ArrowLeft } from 'lucide-react';

interface CostComparisonProps {
  age: number;
  onGetStarted: () => void;
  onBack: () => void;
  onBookAdvisor?: () => void;
}

const CostComparison = ({ age, onGetStarted, onBack, onBookAdvisor }: CostComparisonProps) => {
  const baseCost = 15;
  const monthlyNow = Math.round(baseCost + (age - 20) * 1.5);
  const monthlyLater5 = Math.round(baseCost + (age + 5 - 20) * 1.8);
  const monthlyLater10 = Math.round(baseCost + (age + 10 - 20) * 2.2);

  const savings10Years = (monthlyLater10 - monthlyNow) * 12 * 10;
  const coverageAmount = 500000;

  return (
    <div className="min-h-[85vh] bg-white">
      <div className="max-w-4xl mx-auto px-6 py-12">
        {/* Back button */}
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-sun-grey-text hover:text-sun-blue transition-colors mb-12"
        >
          <ArrowLeft size={18} />
          <span className="text-sm">Back</span>
        </button>

        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-sm text-sun-teal font-medium mb-4">Your personalized quote</p>
          <h1 className="text-4xl md:text-5xl font-serif text-sun-blue leading-tight mb-4">
            At age {age}, you could pay
          </h1>
          <div className="inline-block">
            <span className="text-6xl md:text-7xl font-bold text-sun-blue">${monthlyNow}</span>
            <span className="text-2xl text-sun-grey-text">/month</span>
          </div>
          <p className="text-sun-grey-text mt-4">
            for ${coverageAmount.toLocaleString()} in coverage
          </p>
        </div>

        {/* Why start now */}
        <div className="mb-16">
          <h2 className="text-xl font-serif text-sun-blue text-center mb-8">
            Why starting today matters
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-gray-200 rounded-xl overflow-hidden">
            <div className="bg-sun-teal text-white p-8 text-center">
              <p className="text-sm opacity-80 mb-2">Today at {age}</p>
              <p className="text-4xl font-bold mb-1">${monthlyNow}</p>
              <p className="text-sm opacity-80">/month</p>
              <div className="mt-4 inline-block bg-white/20 text-xs px-3 py-1 rounded-full">
                Best rate
              </div>
            </div>
            <div className="bg-white p-8 text-center">
              <p className="text-sm text-gray-500 mb-2">In 5 years at {age + 5}</p>
              <p className="text-4xl font-bold text-sun-grey-text mb-1">${monthlyLater5}</p>
              <p className="text-sm text-gray-500">/month</p>
              <p className="mt-4 text-sm text-red-500 font-medium">
                +${monthlyLater5 - monthlyNow} more
              </p>
            </div>
            <div className="bg-white p-8 text-center">
              <p className="text-sm text-gray-500 mb-2">In 10 years at {age + 10}</p>
              <p className="text-4xl font-bold text-sun-grey-text mb-1">${monthlyLater10}</p>
              <p className="text-sm text-gray-500">/month</p>
              <p className="mt-4 text-sm text-red-500 font-medium">
                +${monthlyLater10 - monthlyNow} more
              </p>
            </div>
          </div>
        </div>

        {/* Savings highlight */}
        <div className="bg-[#fdf8ed] rounded-xl p-8 mb-16 text-center">
          <p className="text-sun-grey-text mb-2">By starting today, you could save</p>
          <p className="text-5xl font-bold text-sun-blue mb-2">
            ${savings10Years.toLocaleString()}
          </p>
          <p className="text-sun-grey-text">over the next 10 years</p>
        </div>

        {/* What you get */}
        <div className="mb-16">
          <h2 className="text-xl font-serif text-sun-blue text-center mb-8">
            What's included
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { title: '$500,000 coverage', desc: 'Protect your family\'s financial future' },
              { title: '20-year term', desc: 'Locked-in rate for two decades' },
              { title: 'No medical exam', desc: 'Simple health questions online' },
              { title: 'Cancel anytime', desc: 'No penalties or hidden fees' },
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-4 p-4">
                <div className="w-6 h-6 rounded-full bg-sun-yellow flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg className="w-4 h-4 text-sun-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <p className="font-medium text-sun-blue">{item.title}</p>
                  <p className="text-sm text-sun-grey-text">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Talk to Advisor */}
        <div className="mb-16 p-6 border-2 border-dashed border-gray-200 rounded-xl text-center">
          <p className="text-sun-grey-text mb-3">Have questions? Prefer to talk to someone?</p>
          <button
            onClick={onBookAdvisor}
            className="text-sun-blue font-bold hover:underline inline-flex items-center gap-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            Book a free call with an advisor
          </button>
        </div>

        {/* CTA */}
        <div className="text-center">
          <button
            onClick={onGetStarted}
            className="bg-sun-yellow text-sun-blue font-bold px-12 py-4 rounded-lg hover:bg-sun-yellow-hover transition-colors text-lg"
          >
            Continue to sign up
          </button>
          <p className="text-sm text-gray-400 mt-4">
            Takes about 5 minutes · No commitment required
          </p>
        </div>
      </div>
    </div>
  );
};

export default CostComparison;
