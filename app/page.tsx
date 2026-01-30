'use client';

import { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import AgeInput from '@/components/AgeInput';
import CostComparison from '@/components/CostComparison';
import MockSignup from '@/components/MockSignup';
import Dashboard from '@/components/Dashboard';
import ChatWidget from '@/components/ChatWidget';
import BookingModal from '@/components/BookingModal';

type Step = 'age' | 'comparison' | 'signup' | 'dashboard';

export default function Home() {
  const [step, setStep] = useState<Step>('age');
  const [age, setAge] = useState<number>(30);
  const [userData, setUserData] = useState({
    name: '',
    email: '',
    plan: 'basic'
  });
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  const handleAgeSubmit = (inputAge: number) => {
    setAge(inputAge);
    setStep('comparison');
  };

  const handleGetStarted = () => {
    setStep('signup');
  };

  const handleSignupComplete = (data: { name: string; email: string; plan: string }) => {
    setUserData(data);
    setStep('dashboard');
  };

  const handleBack = () => {
    if (step === 'comparison') setStep('age');
    if (step === 'signup') setStep('comparison');
  };

  const handleOpenBooking = () => {
    setIsBookingOpen(true);
  };

  return (
    <main className="min-h-screen flex flex-col">
      <Navbar />

      <div className="flex-1">
        {step === 'age' && (
          <AgeInput onSubmit={handleAgeSubmit} />
        )}

        {step === 'comparison' && (
          <CostComparison
            age={age}
            onGetStarted={handleGetStarted}
            onBack={handleBack}
            onBookAdvisor={handleOpenBooking}
          />
        )}

        {step === 'signup' && (
          <MockSignup
            age={age}
            onComplete={handleSignupComplete}
            onBack={handleBack}
          />
        )}

        {step === 'dashboard' && (
          <Dashboard
            userData={userData}
            age={age}
            onBookAdvisor={handleOpenBooking}
          />
        )}
      </div>

      <Footer />
      <ChatWidget onBookAdvisor={handleOpenBooking} />
      <BookingModal isOpen={isBookingOpen} onClose={() => setIsBookingOpen(false)} />
    </main>
  );
}
