
import React from 'react';
import { ConceptExplanation, ExplanationLevel } from '../types';

interface ConceptCardProps {
  data: ConceptExplanation;
  levelFilter: ExplanationLevel;
}

const ConceptCard: React.FC<ConceptCardProps> = ({ data, levelFilter }) => {
  const showSimple = levelFilter === ExplanationLevel.ALL || levelFilter === ExplanationLevel.SIMPLE;
  const showTechnical = levelFilter === ExplanationLevel.ALL || levelFilter === ExplanationLevel.TECHNICAL;
  const showInterview = levelFilter === ExplanationLevel.ALL || levelFilter === ExplanationLevel.INTERVIEW;

  return (
    <div className="w-full max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between border-b border-slate-200 pb-4">
        <h2 className="text-3xl font-bold text-slate-800 tracking-tight">{data.concept}</h2>
        <span className="px-3 py-1 bg-indigo-100 text-indigo-700 text-xs font-bold uppercase tracking-wider rounded-full">
          AI Analysis Complete
        </span>
      </div>

      {showSimple && data.simpleExplanation && (
        <section className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <div className="flex items-center mb-4 text-slate-900">
            <div className="w-1 bg-indigo-500 h-6 mr-3 rounded-full"></div>
            <h3 className="text-xl font-bold">1. Simple Explanation</h3>
          </div>
          <p className="text-slate-600 leading-relaxed text-lg whitespace-pre-line">
            {data.simpleExplanation}
          </p>
        </section>
      )}

      {showTechnical && data.technicalExplanation && (
        <section className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <div className="flex items-center mb-4 text-slate-900">
            <div className="w-1 bg-slate-800 h-6 mr-3 rounded-full"></div>
            <h3 className="text-xl font-bold">2. Technical Explanation</h3>
          </div>
          <p className="text-slate-600 leading-relaxed font-mono text-sm bg-slate-50 p-4 rounded-xl whitespace-pre-line">
            {data.technicalExplanation}
          </p>
        </section>
      )}

      {showInterview && data.interviewExplanation && (
        <section className="bg-indigo-600 text-white p-6 rounded-2xl shadow-lg transform hover:scale-[1.01] transition-transform">
          <div className="flex items-center mb-4">
            <svg className="w-6 h-6 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z" />
            </svg>
            <h3 className="text-xl font-bold">3. Interview Explanation</h3>
          </div>
          <blockquote className="italic border-l-4 border-indigo-400 pl-4 py-2 text-indigo-50 text-lg">
            {data.interviewExplanation}
          </blockquote>
        </section>
      )}

      {data.examples.length > 0 && (
        <section className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <div className="flex items-center mb-4 text-slate-900">
            <div className="w-1 bg-emerald-500 h-6 mr-3 rounded-full"></div>
            <h3 className="text-xl font-bold">4. Examples</h3>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {data.examples.map((example, idx) => (
              <div key={idx} className="p-4 bg-emerald-50 text-emerald-900 rounded-xl border border-emerald-100 text-sm">
                {example}
              </div>
            ))}
          </div>
        </section>
      )}

      {data.keyPoints.length > 0 && (
        <section className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <div className="flex items-center mb-4 text-slate-900">
            <div className="w-1 bg-amber-500 h-6 mr-3 rounded-full"></div>
            <h3 className="text-xl font-bold">5. Key Points to Remember</h3>
          </div>
          <ul className="space-y-3">
            {data.keyPoints.map((point, idx) => (
              <li key={idx} className="flex items-start">
                <svg className="w-5 h-5 text-amber-500 mr-3 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span className="text-slate-600 font-medium">{point}</span>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
};

export default ConceptCard;
