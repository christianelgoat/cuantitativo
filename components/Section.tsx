
import React from 'react';

interface SectionProps {
  title: string;
  items: string[];
  icon: React.ReactNode;
  colorClassName: string;
}

const Section: React.FC<SectionProps> = ({ title, items, icon, colorClassName }) => {
  return (
    <div className="flex flex-col">
      <div className={`flex items-center mb-3 ${colorClassName}`}>
        <div className="w-6 h-6 mr-3">{icon}</div>
        <h4 className="font-bold text-lg">{title}</h4>
      </div>
      <ul className="space-y-3 pl-1">
        {items.map((item, index) => (
          <li key={index} className="flex items-start">
            <span className={`mr-3 mt-1 flex-shrink-0 h-2 w-2 rounded-full ${colorClassName.replace('text-', 'bg-').replace('-600', '-200')}`}></span>
            <p className="text-slate-600 text-sm">{item}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Section;
