import React from 'react';
import { ArrowRight } from 'lucide-react';

interface CardItem {
  title: string;
  description: string;
  icon?: React.ReactNode;
  linkText: string;
  href: string;
}

interface GridSectionProps {
  title: string;
  description?: string;
  items: CardItem[];
  bgColor?: string;
}

const GridSection: React.FC<GridSectionProps> = ({ 
  title, 
  description, 
  items, 
  bgColor = 'bg-white' 
}) => {
  return (
    <section className={`py-16 md:py-24 ${bgColor}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-sun-blue mb-4">{title}</h2>
          {description && (
            <p className="text-xl text-sun-grey-text">{description}</p>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {items.map((item, index) => (
            <div 
              key={index} 
              className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 group flex flex-col h-full"
            >
              {item.icon && (
                <div className="mb-6 text-sun-teal">
                  {item.icon}
                </div>
              )}
              <h3 className="text-2xl font-bold text-sun-blue mb-3 group-hover:text-sun-teal transition-colors">
                {item.title}
              </h3>
              <p className="text-sun-grey-text mb-6 leading-relaxed flex-grow">
                {item.description}
              </p>
              <a 
                href={item.href} 
                className="inline-flex items-center font-bold text-sun-blue group-hover:text-sun-teal transition-colors mt-auto"
              >
                {item.linkText}
                <ArrowRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GridSection;
