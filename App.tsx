
import React, { useState, useCallback } from 'react';
import Header from './components/Header';
import SearchForm from './components/SearchForm';
import ConceptCard from './components/ConceptCard';
import LoadingSkeleton from './components/LoadingSkeleton';
import { ConceptExplanation, ExplanationLevel } from './types';
import { getExplanation } from './services/gemini';

const App: React.FC = () => {
  const [explanation, setExplanation] = useState<ConceptExplanation | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [activeLevel, setActiveLevel] = useState<ExplanationLevel>(ExplanationLevel.ALL);

  const handleSearch = useCallback(async (concept: string, level: ExplanationLevel) => {
    setLoading(true);
    setError(null);
    setActiveLevel(level);
    try {
      const data = await getExplanation(concept, level);
      setExplanation(data);
    } catch (err) {
      console.error(err);
      setError('An error occurred while generating the explanation. Please try again.');
    } finally {
      setLoading(false);
    }
  }, []);

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 pb-20 px-4">
      <div className="max-w-6xl mx-auto">
        <Header />
        
        <div className="sticky top-4 z-50 mb-12 transition-all">
          <SearchForm onSearch={handleSearch} isLoading={loading} />
        </div>

        <main>
          {error && (
            <div className="max-w-xl mx-auto bg-red-50 border border-red-200 p-4 rounded-xl text-red-600 text-center mb-8">
              <svg className="w-8 h-8 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p className="font-semibold">{error}</p>
            </div>
          )}

          {!explanation && !loading && !error && (
            <div className="text-center py-20 animate-in fade-in duration-1000">
              <div className="max-w-md mx-auto opacity-40">
                <svg className="w-24 h-24 mx-auto mb-6 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
                <p className="text-xl font-medium text-slate-500">Search for a concept to begin your learning journey.</p>
              </div>
            </div>
          )}

          {loading && <LoadingSkeleton />}

          {explanation && !loading && (
            <ConceptCard data={explanation} levelFilter={activeLevel} />
          )}
        </main>

        <footer className="mt-20 pt-8 border-t border-slate-200 text-center">
          <p className="text-slate-400 text-sm max-w-2xl mx-auto leading-relaxed">
            ConceptIQ uses advanced AI models to synthesize educational content. 
            This app is an AI-based educational tool intended for learning and concept clarity.
          </p>
          <p className="mt-4 text-slate-300 font-bold tracking-widest text-xs uppercase">
            &copy; 2025 ConceptIQ Premium
          </p>
        </footer>
      </div>
    </div>
  );
};

export default App;
