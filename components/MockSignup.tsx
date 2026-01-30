'use client';

import { useState } from 'react';
import { ArrowLeft, Check } from 'lucide-react';

interface MockSignupProps {
  age: number;
  onComplete: (data: { name: string; email: string; plan: string }) => void;
  onBack: () => void;
}

const MockSignup = ({ age, onComplete, onBack }: MockSignupProps) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    plan: 'standard'
  });

  const baseCost = 15;
  const monthlyNow = Math.round(baseCost + (age - 20) * 1.5);

  const plans = [
    { id: 'basic', name: 'Basic', coverage: '250K', price: Math.round(monthlyNow * 0.6) },
    { id: 'standard', name: 'Standard', coverage: '500K', price: monthlyNow, recommended: true },
    { id: 'premium', name: 'Premium', coverage: '1M', price: Math.round(monthlyNow * 1.8) }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onComplete(formData);
  };

  return (
    <div className="min-h-[85vh] bg-white">
      <div className="max-w-lg mx-auto px-6 py-12">
        {/* Back button */}
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-sun-grey-text hover:text-sun-blue transition-colors mb-12"
        >
          <ArrowLeft size={18} />
          <span className="text-sm">Back</span>
        </button>

        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-3xl font-serif text-sun-blue mb-2">
            Create your account
          </h1>
          <p className="text-sun-grey-text">
            Join Prospr to manage your life insurance
          </p>
        </div>

        {/* Plan Selection */}
        <div className="mb-8">
          <label className="block text-sm font-medium text-sun-grey-text mb-3">
            Select your plan
          </label>
          <div className="grid grid-cols-3 gap-3">
            {plans.map((plan) => (
              <button
                key={plan.id}
                type="button"
                onClick={() => setFormData({ ...formData, plan: plan.id })}
                className={`relative p-4 rounded-lg border-2 transition-all text-center ${
                  formData.plan === plan.id
                    ? 'border-sun-yellow bg-sun-yellow/5'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                {plan.recommended && (
                  <span className="absolute -top-2 left-1/2 -translate-x-1/2 text-xs bg-sun-teal text-white px-2 py-0.5 rounded-full">
                    Popular
                  </span>
                )}
                <p className="font-medium text-sun-blue">{plan.coverage}</p>
                <p className="text-lg font-bold text-sun-blue">${plan.price}</p>
                <p className="text-xs text-gray-500">/month</p>
                {formData.plan === plan.id && (
                  <div className="absolute top-2 right-2 w-5 h-5 bg-sun-yellow rounded-full flex items-center justify-center">
                    <Check size={12} className="text-sun-blue" />
                  </div>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-sun-grey-text mb-2">
              Full name
            </label>
            <input
              type="text"
              id="name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="Jane Doe"
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-sun-yellow transition-colors"
              required
            />
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-medium text-sun-grey-text mb-2">
              Email
            </label>
            <input
              type="email"
              id="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              placeholder="jane@example.com"
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-sun-yellow transition-colors"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-sun-yellow text-sun-blue font-bold px-6 py-4 rounded-lg hover:bg-sun-yellow-hover transition-colors text-lg mt-8"
          >
            Create account
          </button>
        </form>

        <p className="text-xs text-center text-gray-400 mt-6">
          By continuing, you agree to our Terms of Service and Privacy Policy
        </p>

        {/* Prospr branding */}
        <div className="mt-12 pt-8 border-t border-gray-100 text-center">
          <div className="inline-flex items-center gap-2 text-gray-400">
            <svg width="20" height="20" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="30" cy="30" r="30" fill="#EAAB00"/>
              <circle cx="30" cy="30" r="10" fill="#EAAB00" stroke="#00396c" strokeWidth="2"/>
            </svg>
            <span className="text-sm">Powered by Prospr</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MockSignup;
