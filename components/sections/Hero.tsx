import React, { useEffect, useState } from 'react';
import { Shield, TrendingDown, Clock, AlertTriangle, Activity } from '../ui/Icons';

export const Hero: React.FC = () => {
  const [threatCount, setThreatCount] = useState(0);

  useEffect(() => {
    // Animate the threat counter up to 47
    let start = 0;
    const end = 47;
    const duration = 2000;
    const increment = end / (duration / 16);
    
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setThreatCount(end);
        clearInterval(timer);
      } else {
        setThreatCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col justify-center pt-24 pb-16 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none"></div>
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-secondary/5 to-transparent pointer-events-none"></div>
      
      {/* Matrix Rain / Data Effect Layer (Simulated with simple grid pulse for performance) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
         <div className="absolute top-[-50%] left-[20%] w-[1px] h-[200%] bg-gradient-to-b from-transparent via-secondary/20 to-transparent animate-pulse-slow"></div>
         <div className="absolute top-[-50%] left-[50%] w-[1px] h-[200%] bg-gradient-to-b from-transparent via-secondary/10 to-transparent animate-pulse-slow" style={{ animationDelay: '1s' }}></div>
         <div className="absolute top-[-50%] left-[80%] w-[1px] h-[200%] bg-gradient-to-b from-transparent via-secondary/20 to-transparent animate-pulse-slow" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center mb-12">
          {/* Live Threat Counter */}
          <div className="inline-flex items-center gap-3 bg-surface/80 border border-secondary/20 rounded-full px-6 py-2 mb-8 backdrop-blur-md animate-float shadow-[0_0_15px_rgba(0,212,170,0.15)]">
            <div className="relative">
              <Shield className="w-5 h-5 text-secondary" />
              <span className="absolute -top-1 -right-1 w-2 h-2 bg-accent rounded-full animate-pulse"></span>
            </div>
            <div className="text-left flex flex-col leading-none">
              <span className="text-sm font-mono text-secondary font-bold tracking-wide">
                {threatCount} ATTACKS BLOCKED
              </span>
              <span className="text-[10px] text-gray-400 uppercase tracking-widest mt-1">
                Real-time Meridian Data (YTD)
              </span>
            </div>
          </div>

          <h1 className="text-5xl md:text-7xl font-heading font-bold leading-tight mb-6">
            Your Security Team Stops Breaches. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary to-blue-400">
              Our AI Catches Them First.
            </span>
          </h1>

          <p className="text-xl text-gray-400 mb-10 max-w-3xl mx-auto leading-relaxed font-light">
            SentinelCore reduced Meridian Federal Credit Union's threat detection time from <span className="text-white font-mono font-medium">197 hours</span> to <span className="text-secondary font-mono font-bold">4.2 hours</span> while cutting false positives by <span className="text-white font-mono font-medium">88%</span>—protecting <span className="text-white font-mono font-medium">$2.8 billion</span> in member assets.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="group relative px-8 py-4 bg-secondary/10 text-secondary font-heading font-bold text-lg rounded-sm border border-secondary hover:bg-secondary hover:text-primary transition-all duration-300 shadow-[0_0_20px_rgba(0,212,170,0.2)] hover:shadow-[0_0_40px_rgba(0,212,170,0.4)]">
              <span className="relative z-10">Explore the Platform</span>
              <div className="absolute inset-0 bg-secondary/20 blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </button>
            <button className="px-8 py-4 bg-transparent text-gray-300 font-heading font-medium text-lg border border-gray-700 hover:border-white hover:text-white transition-all rounded-sm">
              Download Security Assessment
            </button>
          </div>
        </div>

        {/* Stats Bar */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-16">
          <StatsCard 
            value="4.2 hrs" 
            label="Mean Time to Detect" 
            prev="197 hrs" 
            icon={<Clock className="w-5 h-5 text-secondary" />}
          />
          <StatsCard 
            value="23 min" 
            label="Mean Time to Respond" 
            prev="38 hrs" 
            icon={<Activity className="w-5 h-5 text-secondary" />}
          />
          <StatsCard 
            value="8.4%" 
            label="False Positive Rate" 
            prev="73%" 
            icon={<AlertTriangle className="w-5 h-5 text-secondary" />}
          />
          <StatsCard 
            value="$4.2M" 
            label="Breach Cost Avoided" 
            prev="Est." 
            icon={<Shield className="w-5 h-5 text-secondary" />}
            isCurrency
          />
        </div>
      </div>
    </section>
  );
};

const StatsCard: React.FC<{ value: string; label: string; prev: string; icon: React.ReactNode; isCurrency?: boolean }> = ({ value, label, prev, icon, isCurrency }) => (
  <div className="bg-surface border border-gray-800 p-6 rounded-lg relative overflow-hidden group hover:border-secondary/50 transition-colors duration-300">
    <div className="absolute top-0 right-0 p-4 opacity-20 group-hover:opacity-100 transition-opacity">
      {icon}
    </div>
    <div className="relative z-10">
      <div className="text-4xl font-mono font-bold text-white mb-2 tracking-tight group-hover:text-secondary transition-colors">
        {value}
      </div>
      <div className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-3">
        {label}
      </div>
      <div className="flex items-center text-sm font-mono text-secondary">
        <TrendingDown className="w-4 h-4 mr-1" />
        <span>from {prev}</span>
      </div>
    </div>
    <div className="absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r from-secondary to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
  </div>
);