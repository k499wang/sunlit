'use client';

import { useState, useRef, useEffect } from 'react';
import { X, Send, MessageCircle } from 'lucide-react';

interface Message {
  id: number;
  text: string;
  sender: 'user' | 'bot';
  time: string;
}

interface ChatWidgetProps {
  onBookAdvisor?: () => void;
}

const ChatWidget = ({ onBookAdvisor }: ChatWidgetProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "Hi! I'm Prospr, your digital insurance assistant. How can I help you today?",
      sender: 'bot',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const quickReplies = [
    'Get a quote',
    'Policy questions',
    'Book an advisor',
    'File a claim'
  ];

  const botResponses: Record<string, string> = {
    'get a quote': "I'd be happy to help you get a quote! To provide an accurate estimate, I'll need a few details. What type of coverage are you looking for - Term Life, Whole Life, or are you unsure?",
    'policy questions': "Of course! I can help with policy questions. Are you asking about an existing policy, or do you have questions about coverage options before purchasing?",
    'book an advisor': "Great choice! I'm opening the booking calendar for you now. You can schedule a free consultation with a licensed Sun Life advisor at a time that works for you.",
    'file a claim': "I'm sorry to hear you need to file a claim. I can guide you through the process. First, what type of claim are you filing - life insurance, critical illness, or disability?",
    'default': "Thanks for your message! I'm here to help with any questions about life insurance, your policy, or getting started with Sun Life. What would you like to know more about?"
  };

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: messages.length + 1,
      text: input,
      sender: 'user',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    // Simulate bot response
    setTimeout(() => {
      const lowercaseInput = input.toLowerCase();
      let response = botResponses['default'];

      for (const [key, value] of Object.entries(botResponses)) {
        if (lowercaseInput.includes(key)) {
          response = value;
          break;
        }
      }

      const botMessage: Message = {
        id: messages.length + 2,
        text: response,
        sender: 'bot',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setIsTyping(false);
      setMessages(prev => [...prev, botMessage]);
    }, 1000 + Math.random() * 1000);
  };

  const handleQuickReply = (reply: string) => {
    setInput(reply);
    setTimeout(() => {
      const userMessage: Message = {
        id: messages.length + 1,
        text: reply,
        sender: 'user',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => [...prev, userMessage]);
      setIsTyping(true);

      setTimeout(() => {
        const response = botResponses[reply.toLowerCase()] || botResponses['default'];
        const botMessage: Message = {
          id: messages.length + 2,
          text: response,
          sender: 'bot',
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };

        setIsTyping(false);
        setMessages(prev => [...prev, botMessage]);

        // Open booking modal for advisor booking
        if (reply.toLowerCase() === 'book an advisor' && onBookAdvisor) {
          setTimeout(() => {
            onBookAdvisor();
          }, 500);
        }
      }, 1000 + Math.random() * 1000);
    }, 100);
    setInput('');
  };

  return (
    <>
      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 w-[380px] h-[520px] bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden z-50 border border-gray-200">
          {/* Header */}
          <div className="bg-sun-blue px-5 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-sun-yellow rounded-full flex items-center justify-center">
                <svg width="20" height="20" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="30" cy="30" r="10" fill="#EAAB00" stroke="#00396c" strokeWidth="2"/>
                  <line x1="30" y1="10" x2="30" y2="18" stroke="#00396c" strokeWidth="2"/>
                  <line x1="30" y1="42" x2="30" y2="50" stroke="#00396c" strokeWidth="2"/>
                  <line x1="10" y1="30" x2="18" y2="30" stroke="#00396c" strokeWidth="2"/>
                  <line x1="42" y1="30" x2="50" y2="30" stroke="#00396c" strokeWidth="2"/>
                </svg>
              </div>
              <div>
                <h3 className="font-bold text-white">Prospr</h3>
                <p className="text-xs text-white/70">by Sun Life • Online</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-white/70 hover:text-white transition-colors p-1"
            >
              <X size={20} />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[80%] ${
                    message.sender === 'user'
                      ? 'bg-sun-blue text-white rounded-2xl rounded-br-md'
                      : 'bg-white text-gray-800 rounded-2xl rounded-bl-md shadow-sm border border-gray-100'
                  } px-4 py-3`}
                >
                  <p className="text-sm leading-relaxed">{message.text}</p>
                  <p className={`text-xs mt-1 ${message.sender === 'user' ? 'text-white/60' : 'text-gray-400'}`}>
                    {message.time}
                  </p>
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-white rounded-2xl rounded-bl-md px-4 py-3 shadow-sm border border-gray-100">
                  <div className="flex gap-1">
                    <span className="w-2 h-2 bg-gray-300 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
                    <span className="w-2 h-2 bg-gray-300 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
                    <span className="w-2 h-2 bg-gray-300 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Quick Replies */}
          {messages.length <= 2 && (
            <div className="px-4 py-3 bg-white border-t border-gray-100">
              <p className="text-xs text-gray-500 mb-2">Quick replies</p>
              <div className="flex flex-wrap gap-2">
                {quickReplies.map((reply) => (
                  <button
                    key={reply}
                    onClick={() => handleQuickReply(reply)}
                    className="text-xs px-3 py-1.5 bg-sun-yellow/10 text-sun-blue rounded-full hover:bg-sun-yellow/20 transition-colors font-medium"
                  >
                    {reply}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Input */}
          <div className="p-4 bg-white border-t border-gray-100">
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Type a message..."
                className="flex-1 px-4 py-2.5 bg-gray-100 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-sun-yellow/50"
              />
              <button
                onClick={handleSend}
                disabled={!input.trim()}
                className="w-10 h-10 bg-sun-yellow rounded-full flex items-center justify-center hover:bg-sun-yellow-hover transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Send size={18} className="text-sun-blue" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`fixed bottom-6 right-6 w-14 h-14 rounded-full shadow-lg flex items-center justify-center transition-all z-50 ${
          isOpen
            ? 'bg-gray-600 hover:bg-gray-700'
            : 'bg-sun-yellow hover:bg-sun-yellow-hover'
        }`}
      >
        {isOpen ? (
          <X size={24} className="text-white" />
        ) : (
          <MessageCircle size={24} className="text-sun-blue" />
        )}
      </button>

      {/* Notification Badge */}
      {!isOpen && (
        <span className="fixed bottom-16 right-6 w-3 h-3 bg-red-500 rounded-full z-50 animate-pulse"></span>
      )}
    </>
  );
};

export default ChatWidget;
