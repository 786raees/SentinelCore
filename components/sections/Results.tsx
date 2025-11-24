import React from 'react';
import { TrendingDown, TrendingUp } from '../ui/Icons';

export const Results: React.FC = () => {
  return (
    <section className="py-24 bg-primary relative">
        <div className="absolute inset-0 bg-gradient-to-b from-dark to-primary pointer-events-none"></div>

        <div className="container mx-auto px-6 relative z-10">
           <div className="max-w-4xl mx-auto text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-heading font-bold mb-4">
                 The Security Transformation at <span className="text-white">Meridian</span>
              </h2>
              
              <div className="my-12">
                 <div className="text-6xl md:text-8xl font-mono font-bold text-transparent bg-clip-text bg-gradient-to-r from-secondary to-blue-500 animate-pulse-slow">
                    1,247%
                 </div>
                 <div className="text-sm font-bold text-gray-400 uppercase tracking-widest mt-2">Return on Investment in 18 Months</div>
              </div>
           </div>

           <div className="bg-[#121826] rounded-xl border border-gray-800 overflow-hidden max-w-5xl mx-auto shadow-2xl">
              <div className="grid grid-cols-3 bg-[#0F1629] p-4 border-b border-gray-800 text-sm font-bold text-gray-400 uppercase tracking-wider">
                 <div className="pl-4">Metric</div>
                 <div className="text-center">Before SentinelCore</div>
                 <div className="text-center text-secondary">After SentinelCore</div>
              </div>
              
              <ResultRow metric="Mean Time to Detect" before="197 hours" after="4.2 hours" highlight />
              <ResultRow metric="Mean Time to Respond" before="38 hours" after="23 minutes" highlight />
              <ResultRow metric="Daily Alerts to Triage" before="4,200+" after="127 actionable" />
              <ResultRow metric="False Positive Rate" before="73%" after="8.4%" highlight />
              <ResultRow metric="Compliance Audit Prep" before="6 weeks" after="4 hours" />
              <ResultRow metric="Security Team Overtime" before="2,340 hrs/year" after="180 hrs/year" />
              <ResultRow metric="Annual Security Incidents" before="12" after="1" highlight />
           </div>

           <div className="mt-16 max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
               <div className="bg-surface p-6 rounded-lg border-l-4 border-secondary">
                  <h4 className="text-white font-bold mb-2">March 2024</h4>
                  <p className="text-gray-400 text-sm">Blocked coordinated credential stuffing attack targeting 12,000 accounts in real-time.</p>
               </div>
               <div className="bg-surface p-6 rounded-lg border-l-4 border-secondary">
                  <h4 className="text-white font-bold mb-2">October 2024</h4>
                  <p className="text-gray-400 text-sm">Passed PCI-DSS audit with zero findings for the first time in company history.</p>
               </div>
           </div>
        </div>
    </section>
  );
};

const ResultRow: React.FC<{ metric: string; before: string; after: string; highlight?: boolean }> = ({ metric, before, after, highlight }) => (
    <div className="grid grid-cols-3 p-4 border-b border-gray-800 hover:bg-white/5 transition-colors items-center">
       <div className="pl-4 text-gray-300 font-medium">{metric}</div>
       <div className="text-center text-gray-500 font-mono text-sm">{before}</div>
       <div className={`text-center font-mono text-sm font-bold flex items-center justify-center ${highlight ? 'text-secondary' : 'text-white'}`}>
          {after}
          {highlight && <TrendingDown className="w-3 h-3 ml-1" />}
       </div>
    </div>
);