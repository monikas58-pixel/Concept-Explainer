
import React, { useState } from 'react';
import { ExplanationLevel } from '../types';

interface SearchFormProps {
  onSearch: (concept: string, level: ExplanationLevel) => void;
  isLoading: boolean;
}

const SearchForm: React.FC<SearchFormProps> = ({ onSearch, isLoading }) => {
  const [concept, setConcept] = useState('');
  const [level, setLevel] = useState<ExplanationLevel>(ExplanationLevel.ALL);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (concept.trim()) {
      onSearch(concept.trim(), level);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-3xl mx-auto bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
      <div className="flex flex-col md:flex-row p-2">
        <div className="flex-grow flex items-center px-4 py-2">
          <svg className="w-5 h-5 text-slate-400 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text"
            value={concept}
            onChange={(e) => setConcept(e.target.value)}
            placeholder="Enter any concept (e.g. Quantum Computing, Recursion...)"
            className="w-full outline-none text-slate-700 bg-transparent placeholder-slate-400 font-medium"
            disabled={isLoading}
          />
        </div>
        <div className="flex items-center gap-2 p-2 bg-slate-50 md:bg-transparent">
          <select
            value={level}
            onChange={(e) => setLevel(e.target.value as ExplanationLevel)}
            className="px-3 py-2 text-sm font-semibold text-slate-600 bg-white md:bg-slate-100 rounded-lg outline-none border border-slate-200 md:border-transparent transition-all hover:bg-slate-200 cursor-pointer"
            disabled={isLoading}
          >
            <option value={ExplanationLevel.ALL}>Full Detail</option>
            <option value={ExplanationLevel.SIMPLE}>Simple Level</option>
            <option value={ExplanationLevel.TECHNICAL}>Technical Level</option>
            <option value={ExplanationLevel.INTERVIEW}>Interview Level</option>
          </select>
          <button
            type="submit"
            disabled={isLoading || !concept.trim()}
            className="px-6 py-2 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 focus:ring-4 focus:ring-indigo-100 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-md"
          >
            {isLoading ? (
              <span className="flex items-center">
                <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Processing
              </span>
            ) : 'Explain'}
          </button>
        </div>
      </div>
    </form>
  );
};

export default SearchForm;
