'use client';

import Link from 'next/link';

const Navbar = () => {
  return (
    <nav className="bg-white border-b border-gray-100">
      <div className="max-w-5xl mx-auto px-6">
        <div className="flex justify-between h-16 items-center">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <svg width="28" height="28" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="30" cy="30" r="30" fill="#EAAB00"/>
              <circle cx="30" cy="30" r="10" fill="#EAAB00" stroke="#00396c" strokeWidth="2"/>
              <line x1="30" y1="6" x2="30" y2="16" stroke="#00396c" strokeWidth="2"/>
              <line x1="30" y1="44" x2="30" y2="54" stroke="#00396c" strokeWidth="2"/>
              <line x1="6" y1="30" x2="16" y2="30" stroke="#00396c" strokeWidth="2"/>
              <line x1="44" y1="30" x2="54" y2="30" stroke="#00396c" strokeWidth="2"/>
            </svg>
            <span className="text-xl font-bold text-sun-blue">Sun Life</span>
          </Link>

          {/* Right side */}
          <div className="flex items-center gap-6">
            <Link href="#" className="text-sm text-sun-grey-text hover:text-sun-blue transition-colors">
              Help
            </Link>
            <Link href="#" className="text-sm text-sun-grey-text hover:text-sun-blue transition-colors">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
