'use client';

import { useState } from 'react';

interface DashboardProps {
  userData: {
    name: string;
    email: string;
    plan: string;
  };
  age: number;
  onBookAdvisor?: () => void;
}

const Dashboard = ({ userData, age, onBookAdvisor }: DashboardProps) => {
  const [activeTab, setActiveTab] = useState('overview');

  const baseCost = 15;
  const monthlyNow = Math.round(baseCost + (age - 20) * 1.5);

  const planDetails = {
    basic: { name: 'Basic', coverage: 250000, price: Math.round(monthlyNow * 0.6) },
    standard: { name: 'Standard', coverage: 500000, price: monthlyNow },
    premium: { name: 'Premium', coverage: 1000000, price: Math.round(monthlyNow * 1.8) }
  };

  const currentPlan = planDetails[userData.plan as keyof typeof planDetails] || planDetails.standard;
  const policyNumber = `SL-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;

  return (
    <div className="min-h-[85vh] bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-5xl mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-sun-yellow rounded-full flex items-center justify-center">
                <span className="font-bold text-sun-blue">
                  {userData.name ? userData.name[0].toUpperCase() : 'U'}
                </span>
              </div>
              <div>
                <p className="font-medium text-sun-blue">
                  Welcome back, {userData.name || 'there'}
                </p>
                <p className="text-sm text-gray-500">{userData.email}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <svg width="24" height="24" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="30" cy="30" r="30" fill="#EAAB00"/>
                <circle cx="30" cy="30" r="10" fill="#EAAB00" stroke="#00396c" strokeWidth="2"/>
              </svg>
              <span className="font-bold text-sun-blue">Prospr</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-8">
        {/* Policy Status Card */}
        <div className="bg-white rounded-2xl p-8 mb-6 border border-gray-100">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                <span className="text-sm text-green-600 font-medium">Active</span>
              </div>
              <h2 className="text-2xl font-serif text-sun-blue mb-1">
                {currentPlan.name} Life Insurance
              </h2>
              <p className="text-gray-500">Policy #{policyNumber}</p>
            </div>
            <div className="text-right">
              <p className="text-4xl font-bold text-sun-blue">
                ${currentPlan.coverage.toLocaleString()}
              </p>
              <p className="text-gray-500">coverage</p>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="bg-white rounded-xl p-6 border border-gray-100">
            <p className="text-sm text-gray-500 mb-1">Monthly Premium</p>
            <p className="text-2xl font-bold text-sun-blue">${currentPlan.price}</p>
            <p className="text-xs text-green-500 mt-2">✓ Auto-pay on</p>
          </div>
          <div className="bg-white rounded-xl p-6 border border-gray-100">
            <p className="text-sm text-gray-500 mb-1">Next Payment</p>
            <p className="text-2xl font-bold text-sun-blue">
              {new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
            </p>
            <p className="text-xs text-gray-400 mt-2">${currentPlan.price}.00</p>
          </div>
          <div className="bg-white rounded-xl p-6 border border-gray-100">
            <p className="text-sm text-gray-500 mb-1">Policy Term</p>
            <p className="text-2xl font-bold text-sun-blue">20 years</p>
            <p className="text-xs text-gray-400 mt-2">Started today</p>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
          <div className="flex border-b border-gray-100">
            {['overview', 'documents', 'payments', 'beneficiaries'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex-1 px-6 py-4 text-sm font-medium capitalize transition-colors ${
                  activeTab === tab
                    ? 'text-sun-blue border-b-2 border-sun-yellow bg-sun-yellow/5'
                    : 'text-gray-500 hover:text-sun-blue'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="p-6">
            {activeTab === 'overview' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-sm font-medium text-gray-500 mb-4">Policy Details</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 bg-gray-50 rounded-lg">
                      <p className="text-xs text-gray-500">Policy Type</p>
                      <p className="font-medium text-sun-blue">Term Life</p>
                    </div>
                    <div className="p-4 bg-gray-50 rounded-lg">
                      <p className="text-xs text-gray-500">Insured Age</p>
                      <p className="font-medium text-sun-blue">{age} years</p>
                    </div>
                    <div className="p-4 bg-gray-50 rounded-lg">
                      <p className="text-xs text-gray-500">Death Benefit</p>
                      <p className="font-medium text-sun-blue">${currentPlan.coverage.toLocaleString()}</p>
                    </div>
                    <div className="p-4 bg-gray-50 rounded-lg">
                      <p className="text-xs text-gray-500">Term Length</p>
                      <p className="font-medium text-sun-blue">20 Years</p>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-medium text-gray-500 mb-4">Coverage Breakdown</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center p-4 bg-sun-yellow/10 rounded-lg">
                      <span className="text-sun-blue">Death Benefit</span>
                      <span className="font-bold text-sun-blue">${currentPlan.coverage.toLocaleString()}</span>
                    </div>
                    {userData.plan !== 'basic' && (
                      <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                        <span className="text-gray-600">Accidental Death</span>
                        <span className="font-medium text-gray-600">${(currentPlan.coverage / 2).toLocaleString()}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'documents' && (
              <div className="space-y-3">
                {['Policy Certificate', 'Terms & Conditions', 'Coverage Summary'].map((doc) => (
                  <div
                    key={doc}
                    className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 cursor-pointer transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <svg className="w-5 h-5 text-sun-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                      <span className="text-sun-blue">{doc}</span>
                    </div>
                    <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                    </svg>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'payments' && (
              <div>
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-sm font-medium text-gray-500">Payment History</h3>
                  <span className="text-xs text-green-500 font-medium">All up to date</span>
                </div>
                <div className="p-4 bg-green-50 rounded-lg flex items-center justify-between">
                  <div>
                    <p className="font-medium text-gray-800">Initial payment</p>
                    <p className="text-sm text-gray-500">Today</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-gray-800">${currentPlan.price}.00</p>
                    <p className="text-xs text-green-600">Paid</p>
                  </div>
                </div>
                <div className="mt-4 p-4 bg-sun-yellow/10 rounded-lg">
                  <p className="text-sm text-sun-blue">
                    <strong>Next payment:</strong> ${currentPlan.price}.00 on{' '}
                    {new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                  </p>
                </div>
              </div>
            )}

            {activeTab === 'beneficiaries' && (
              <div className="text-center py-8">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
                <p className="text-gray-500 mb-4">No beneficiaries added yet</p>
                <button className="bg-sun-yellow text-sun-blue font-bold px-6 py-3 rounded-lg hover:bg-sun-yellow-hover transition-colors">
                  Add beneficiary
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Help Card */}
        <div className="mt-6 bg-sun-blue rounded-2xl p-6 text-white">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="font-bold mb-1">Need help?</h3>
              <p className="text-sm text-white/70">Our advisors are here for you</p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={onBookAdvisor}
                className="bg-white/20 text-white font-bold px-5 py-3 rounded-lg hover:bg-white/30 transition-colors text-sm"
              >
                Book a call
              </button>
              <button className="bg-sun-yellow text-sun-blue font-bold px-5 py-3 rounded-lg hover:bg-sun-yellow-hover transition-colors text-sm">
                Chat now
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
