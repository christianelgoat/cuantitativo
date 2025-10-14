
import React from 'react';
import type { InfographicItem } from '../types';
import Section from './Section';
import { ErrorIcon, PositiveIcon, SuggestionIcon } from './Icons';

interface InfographicCardProps {
  item: InfographicItem;
}

const InfographicCard: React.FC<InfographicCardProps> = ({ item }) => {
  return (
    <article className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-slate-200/80 overflow-hidden transform hover:scale-[1.01] transition-transform duration-300 ease-in-out">
      <div className="p-6 sm:p-8">
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-800 mb-4">{item.title}</h2>
        
        <div className="bg-slate-100 border-l-4 border-slate-400 p-4 rounded-r-lg mb-8">
          <h3 className="font-semibold text-slate-700 mb-2">Interacciones Observadas</h3>
          {item.observedInteractions.map((interaction, index) => (
            <p key={index} className="text-slate-600 italic">
              {interaction}
            </p>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
          <Section
            title="Errores / Puntos de Fricción"
            items={item.errors}
            icon={<ErrorIcon />}
            colorClassName="text-rose-600"
          />
          <Section
            title="Sorpresas / Comentarios Positivos"
            items={item.positives}
            icon={<PositiveIcon />}
            colorClassName="text-emerald-600"
          />
          <Section
            title="Comentarios / Sugerencias de Mejora"
            items={item.suggestions}
            icon={<SuggestionIcon />}
            colorClassName="text-sky-600"
          />
        </div>
      </div>
    </article>
  );
};

export default InfographicCard;
