const ValuePropsSection = () => {
  const valueProps = [
    {
      title: 'Trusted for generations',
      description: "Sun Life's roots in Canada go back over 160 years. We're proud to help Canadians achieve lifetime financial security and live healthier lives.",
      icon: (
        <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-sun-dark-teal">
          <path d="M12 20C12 20 16 16 24 16C32 16 36 20 36 20V38H12V20Z" stroke="currentColor" strokeWidth="1.5" fill="none"/>
          <path d="M8 24L24 12L40 24" stroke="currentColor" strokeWidth="1.5" fill="none"/>
          <circle cx="20" cy="28" r="3" stroke="currentColor" strokeWidth="1.5" fill="none"/>
          <circle cx="28" cy="28" r="3" stroke="currentColor" strokeWidth="1.5" fill="none"/>
          <path d="M20 31L24 35L28 31" stroke="currentColor" strokeWidth="1.5" fill="none"/>
        </svg>
      ),
    },
    {
      title: 'Peace of mind that lasts',
      description: "Life is uncertain, but your financial security shouldn't be. We're here to help protect your family and your future, no matter what tomorrow brings.",
      icon: (
        <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-sun-dark-teal">
          <path d="M8 20L24 8L40 20V40H8V20Z" stroke="currentColor" strokeWidth="1.5" fill="none"/>
          <path d="M8 20L24 32L40 20" stroke="currentColor" strokeWidth="1.5" fill="none"/>
          <rect x="18" y="28" width="12" height="12" stroke="currentColor" strokeWidth="1.5" fill="none"/>
        </svg>
      ),
    },
    {
      title: 'Committed to a brighter future',
      description: "Because a brighter future for the world means a brighter future for our Clients and communities, we're building toward a more sustainable world.",
      icon: (
        <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-sun-dark-teal">
          <path d="M24 40V24" stroke="currentColor" strokeWidth="1.5"/>
          <path d="M24 24C24 24 20 20 20 16C20 12 24 8 24 8C24 8 28 12 28 16C28 20 24 24 24 24Z" stroke="currentColor" strokeWidth="1.5" fill="none"/>
          <path d="M24 28C24 28 18 26 16 22C14 18 16 12 16 12" stroke="currentColor" strokeWidth="1.5" fill="none"/>
          <path d="M24 28C24 28 30 26 32 22C34 18 32 12 32 12" stroke="currentColor" strokeWidth="1.5" fill="none"/>
          <path d="M16 40H32" stroke="currentColor" strokeWidth="1.5"/>
        </svg>
      ),
    },
  ];

  return (
    <section className="py-16 bg-white border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-0">
          {valueProps.map((prop, index) => (
            <div
              key={index}
              className={`text-center px-8 py-4 ${
                index !== valueProps.length - 1
                  ? 'md:border-r md:border-gray-200'
                  : ''
              }`}
            >
              <div className="flex justify-center mb-6">
                {prop.icon}
              </div>
              <h3 className="text-xl font-serif font-bold text-sun-dark-teal mb-4">
                {prop.title}
              </h3>
              <p className="text-sun-grey-text text-sm leading-relaxed">
                {prop.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ValuePropsSection;
