'use client';

import { useState } from 'react';
import { X, Calendar, Clock, Video, Phone, Check } from 'lucide-react';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const BookingModal = ({ isOpen, onClose }: BookingModalProps) => {
  const [step, setStep] = useState(1);
  const [booking, setBooking] = useState({
    type: 'video',
    date: '',
    time: '',
    name: '',
    email: '',
    phone: '',
    topic: ''
  });

  if (!isOpen) return null;

  // Generate next 14 days
  const dates = Array.from({ length: 14 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() + i + 1);
    return {
      full: date.toISOString().split('T')[0],
      day: date.toLocaleDateString('en-US', { weekday: 'short' }),
      date: date.getDate(),
      month: date.toLocaleDateString('en-US', { month: 'short' })
    };
  });

  const times = [
    '9:00 AM', '9:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
    '1:00 PM', '1:30 PM', '2:00 PM', '2:30 PM', '3:00 PM', '3:30 PM', '4:00 PM', '4:30 PM'
  ];

  const topics = [
    'Getting a life insurance quote',
    'Understanding my coverage options',
    'Reviewing my existing policy',
    'Family protection planning',
    'Other questions'
  ];

  const handleSubmit = () => {
    setStep(4); // Confirmation step
  };

  const resetAndClose = () => {
    setStep(1);
    setBooking({ type: 'video', date: '', time: '', name: '', email: '', phone: '', topic: '' });
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl w-full max-w-lg max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
          <div>
            <h2 className="font-bold text-sun-blue">Book an advisor</h2>
            <p className="text-sm text-gray-500">Free consultation with a Sun Life advisor</p>
          </div>
          <button onClick={resetAndClose} className="text-gray-400 hover:text-gray-600 transition-colors">
            <X size={24} />
          </button>
        </div>

        {/* Progress */}
        {step < 4 && (
          <div className="px-6 py-3 bg-gray-50 flex items-center gap-2">
            {[1, 2, 3].map((s) => (
              <div key={s} className="flex items-center gap-2 flex-1">
                <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                  step >= s ? 'bg-sun-yellow text-sun-blue' : 'bg-gray-200 text-gray-500'
                }`}>
                  {step > s ? <Check size={14} /> : s}
                </div>
                {s < 3 && <div className={`flex-1 h-0.5 ${step > s ? 'bg-sun-yellow' : 'bg-gray-200'}`} />}
              </div>
            ))}
          </div>
        )}

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {step === 1 && (
            <div className="space-y-6">
              {/* Meeting Type */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">How would you like to meet?</label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => setBooking({ ...booking, type: 'video' })}
                    className={`p-4 rounded-xl border-2 flex flex-col items-center gap-2 transition-all ${
                      booking.type === 'video' ? 'border-sun-yellow bg-sun-yellow/5' : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <Video className={booking.type === 'video' ? 'text-sun-blue' : 'text-gray-400'} size={24} />
                    <span className={`font-medium ${booking.type === 'video' ? 'text-sun-blue' : 'text-gray-600'}`}>Video call</span>
                  </button>
                  <button
                    onClick={() => setBooking({ ...booking, type: 'phone' })}
                    className={`p-4 rounded-xl border-2 flex flex-col items-center gap-2 transition-all ${
                      booking.type === 'phone' ? 'border-sun-yellow bg-sun-yellow/5' : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <Phone className={booking.type === 'phone' ? 'text-sun-blue' : 'text-gray-400'} size={24} />
                    <span className={`font-medium ${booking.type === 'phone' ? 'text-sun-blue' : 'text-gray-600'}`}>Phone call</span>
                  </button>
                </div>
              </div>

              {/* Date Selection */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  <Calendar size={16} className="inline mr-2" />
                  Select a date
                </label>
                <div className="flex gap-2 overflow-x-auto pb-2">
                  {dates.slice(0, 7).map((d) => (
                    <button
                      key={d.full}
                      onClick={() => setBooking({ ...booking, date: d.full })}
                      className={`flex-shrink-0 w-16 p-3 rounded-xl border-2 text-center transition-all ${
                        booking.date === d.full
                          ? 'border-sun-yellow bg-sun-yellow/5'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <p className={`text-xs ${booking.date === d.full ? 'text-sun-blue' : 'text-gray-500'}`}>{d.day}</p>
                      <p className={`text-lg font-bold ${booking.date === d.full ? 'text-sun-blue' : 'text-gray-800'}`}>{d.date}</p>
                      <p className={`text-xs ${booking.date === d.full ? 'text-sun-blue' : 'text-gray-500'}`}>{d.month}</p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Time Selection */}
              {booking.date && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">
                    <Clock size={16} className="inline mr-2" />
                    Select a time
                  </label>
                  <div className="grid grid-cols-4 gap-2">
                    {times.map((time) => (
                      <button
                        key={time}
                        onClick={() => setBooking({ ...booking, time })}
                        className={`py-2 px-3 rounded-lg text-sm font-medium transition-all ${
                          booking.time === time
                            ? 'bg-sun-yellow text-sun-blue'
                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                      >
                        {time}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">What would you like to discuss?</label>
                <div className="space-y-2">
                  {topics.map((topic) => (
                    <button
                      key={topic}
                      onClick={() => setBooking({ ...booking, topic })}
                      className={`w-full p-3 rounded-lg border-2 text-left text-sm transition-all ${
                        booking.topic === topic
                          ? 'border-sun-yellow bg-sun-yellow/5 text-sun-blue'
                          : 'border-gray-200 hover:border-gray-300 text-gray-700'
                      }`}
                    >
                      {topic}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Full name</label>
                <input
                  type="text"
                  value={booking.name}
                  onChange={(e) => setBooking({ ...booking, name: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-sun-yellow"
                  placeholder="Jane Doe"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                <input
                  type="email"
                  value={booking.email}
                  onChange={(e) => setBooking({ ...booking, email: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-sun-yellow"
                  placeholder="jane@example.com"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Phone number</label>
                <input
                  type="tel"
                  value={booking.phone}
                  onChange={(e) => setBooking({ ...booking, phone: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-sun-yellow"
                  placeholder="(555) 123-4567"
                />
              </div>

              {/* Summary */}
              <div className="mt-6 p-4 bg-gray-50 rounded-xl">
                <p className="text-sm font-medium text-gray-700 mb-2">Appointment summary</p>
                <div className="space-y-1 text-sm text-gray-600">
                  <p><span className="text-gray-400">Type:</span> {booking.type === 'video' ? 'Video call' : 'Phone call'}</p>
                  <p><span className="text-gray-400">Date:</span> {new Date(booking.date).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</p>
                  <p><span className="text-gray-400">Time:</span> {booking.time}</p>
                  <p><span className="text-gray-400">Topic:</span> {booking.topic}</p>
                </div>
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="text-center py-8">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Check className="text-green-600" size={32} />
              </div>
              <h3 className="text-xl font-bold text-sun-blue mb-2">You're all set!</h3>
              <p className="text-gray-600 mb-6">
                Your appointment has been booked. We've sent a confirmation to {booking.email}
              </p>

              <div className="bg-sun-yellow/10 rounded-xl p-4 text-left mb-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-sun-yellow rounded-full flex items-center justify-center">
                    {booking.type === 'video' ? <Video size={20} className="text-sun-blue" /> : <Phone size={20} className="text-sun-blue" />}
                  </div>
                  <div>
                    <p className="font-medium text-sun-blue">{booking.type === 'video' ? 'Video call' : 'Phone call'}</p>
                    <p className="text-sm text-gray-600">with Sun Life Advisor</p>
                  </div>
                </div>
                <div className="text-sm text-gray-600 space-y-1">
                  <p>{new Date(booking.date).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</p>
                  <p>{booking.time} (ET)</p>
                </div>
              </div>

              <button
                onClick={resetAndClose}
                className="bg-sun-yellow text-sun-blue font-bold px-8 py-3 rounded-lg hover:bg-sun-yellow-hover transition-colors"
              >
                Done
              </button>
            </div>
          )}
        </div>

        {/* Footer */}
        {step < 4 && (
          <div className="px-6 py-4 border-t border-gray-100 flex justify-between">
            <button
              onClick={() => step > 1 ? setStep(step - 1) : resetAndClose()}
              className="px-6 py-2 text-gray-600 hover:text-sun-blue transition-colors"
            >
              {step === 1 ? 'Cancel' : 'Back'}
            </button>
            <button
              onClick={() => step < 3 ? setStep(step + 1) : handleSubmit()}
              disabled={
                (step === 1 && (!booking.date || !booking.time)) ||
                (step === 2 && !booking.topic) ||
                (step === 3 && (!booking.name || !booking.email || !booking.phone))
              }
              className="bg-sun-yellow text-sun-blue font-bold px-6 py-2 rounded-lg hover:bg-sun-yellow-hover transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {step === 3 ? 'Confirm booking' : 'Continue'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default BookingModal;
