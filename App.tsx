
import React from 'react';
import { infographicData } from './constants';
import InfographicCard from './components/InfographicCard';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans p-4 sm:p-8">
      <div className="max-w-7xl mx-auto">
        <header className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold text-slate-900 tracking-tight">
            Resultados de Prueba de Usabilidad
          </h1>
          <p className="mt-4 text-lg text-slate-600">
            
          </p>
        </header>

        <main className="space-y-10">
          {infographicData.map((item, index) => (
            <InfographicCard key={index} item={item} />
          ))}
        </main>

        <footer className="text-center mt-16 text-slate-500 text-sm">
            
        </footer>
      </div>
    </div>
  );
};

export default App;
