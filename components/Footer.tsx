import Link from 'next/link';

const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-100 py-8">
      <div className="max-w-5xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          {/* Logo and tagline */}
          <div className="flex items-center gap-3">
            <svg width="24" height="24" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="30" cy="30" r="30" fill="#EAAB00"/>
              <circle cx="30" cy="30" r="10" fill="#EAAB00" stroke="#00396c" strokeWidth="2"/>
            </svg>
            <div>
              <span className="font-bold text-sun-blue">Sun Life</span>
              <p className="text-xs text-gray-400">Life's brighter under the sun</p>
            </div>
          </div>

          {/* Links */}
          <div className="flex flex-wrap gap-6 text-sm text-gray-500">
            <Link href="#" className="hover:text-sun-blue transition-colors">Privacy</Link>
            <Link href="#" className="hover:text-sun-blue transition-colors">Terms</Link>
            <Link href="#" className="hover:text-sun-blue transition-colors">Security</Link>
            <Link href="#" className="hover:text-sun-blue transition-colors">Accessibility</Link>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-gray-100 text-xs text-gray-400 text-center md:text-left">
          © {new Date().getFullYear()} Sun Life Assurance Company of Canada. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
