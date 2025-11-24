import React from 'react';
import { Target, AlertTriangle, Shield, CheckCircle } from '../ui/Icons';

export const DetectionEngine: React.FC = () => {
  return (
    <section className="py-24 bg-primary border-t border-gray-900">
      <div className="container mx-auto px-6">
        <div className="mb-16">
          <h2 className="text-3xl md:text-5xl font-heading font-bold mb-6">
            Machine Learning Built for <span className="text-accent">Financial Threats</span>
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl">
            Generic SIEM rules miss targeted attacks. Our models understand how attackers target banks.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* Left: What We Detect */}
          <div className="space-y-4">
            <h3 className="text-xl font-heading font-bold text-white mb-6 flex items-center">
              <Target className="w-5 h-5 text-secondary mr-2" /> What We Detect
            </h3>
            
            <DetectionCard 
              severity="CRITICAL" 
              title="Credential Stuffing Attacks" 
              desc="Identifies distributed login attempts across multiple accounts using ML velocity analysis"
            />
            <DetectionCard 
              severity="CRITICAL" 
              title="Account Takeover Patterns" 
              desc="Detects session hijacking and unauthorized account access within 90 seconds"
            />
            <DetectionCard 
              severity="HIGH" 
              title="Insider Threat Behavior" 
              desc="Flags unusual data access, privilege abuse, and exfiltration patterns"
              color="warning"
            />
            <DetectionCard 
              severity="HIGH" 
              title="API Abuse & Scraping" 
              desc="Monitors all third-party integrations for abnormal request patterns"
              color="warning"
            />
            <DetectionCard 
              severity="MEDIUM" 
              title="Phishing Campaign Detection" 
              desc="Correlates email gateway, endpoint, and authentication logs"
              color="blue"
            />
            <DetectionCard 
              severity="MEDIUM" 
              title="Lateral Movement Attempts" 
              desc="Tracks east-west traffic anomalies within internal network"
              color="blue"
            />
          </div>

          {/* Right: Comparison & Logic */}
          <div className="space-y-8">
             <div className="bg-surface p-8 rounded-xl border border-gray-800">
                <h3 className="text-xl font-heading font-bold text-white mb-6">Legacy vs. SentinelCore</h3>
                <div className="space-y-6">
                  <div>
                    <div className="flex justify-between text-sm text-gray-400 mb-2">
                      <span>Traditional SIEM</span>
                      <span className="text-accent">4,200 alerts/day</span>
                    </div>
                    <div className="w-full h-2 bg-gray-800 rounded-full overflow-hidden">
                       <div className="h-full bg-accent w-full"></div>
                    </div>
                    <div className="text-xs text-accent mt-1">73% False Positives</div>
                  </div>
                  
                  <div>
                    <div className="flex justify-between text-sm text-gray-400 mb-2">
                      <span className="text-white font-bold">SentinelCore</span>
                      <span className="text-secondary">127 actionable/day</span>
                    </div>
                    <div className="w-full h-2 bg-gray-800 rounded-full overflow-hidden">
                       <div className="h-full bg-secondary w-[5%]"></div>
                    </div>
                    <div className="text-xs text-secondary mt-1">8.4% False Positives</div>
                  </div>
                </div>
             </div>

             <div className="bg-surface p-8 rounded-xl border border-secondary/20 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-10">
                   <Shield className="w-24 h-24" />
                </div>
                <h3 className="text-xl font-heading font-bold text-white mb-4">Detection Engine Internals</h3>
                <ul className="space-y-4">
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-secondary mr-3 mt-1 flex-shrink-0" />
                    <span className="text-gray-400 text-sm">
                      <strong className="text-white">Isolation Forest</strong> for anomaly detection across 847 behavioral features
                    </span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-secondary mr-3 mt-1 flex-shrink-0" />
                    <span className="text-gray-400 text-sm">
                      <strong className="text-white">LSTM Neural Networks</strong> for sequential attack pattern recognition
                    </span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-secondary mr-3 mt-1 flex-shrink-0" />
                    <span className="text-gray-400 text-sm">
                      <strong className="text-white">Graph Analysis</strong> for relationship mapping between users, assets, and events
                    </span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-secondary mr-3 mt-1 flex-shrink-0" />
                    <span className="text-gray-400 text-sm">
                      <strong className="text-white">Threat Intelligence</strong> correlation from 23 commercial and open-source feeds
                    </span>
                  </li>
                </ul>
             </div>
          </div>

        </div>
      </div>
    </section>
  );
};

const DetectionCard: React.FC<{ severity: string; title: string; desc: string; color?: string }> = ({ severity, title, desc, color = 'accent' }) => {
  const colorClass = color === 'accent' ? 'text-accent border-accent/30 bg-accent/5' : 
                     color === 'warning' ? 'text-warning border-warning/30 bg-warning/5' :
                     'text-blue-400 border-blue-400/30 bg-blue-400/5';
  
  return (
    <div className={`p-4 rounded-lg border border-gray-800 bg-surface/50 flex items-start group hover:border-gray-600 transition-colors`}>
      <div className={`text-[10px] font-bold px-2 py-1 rounded border mr-4 min-w-[70px] text-center ${colorClass}`}>
        {severity}
      </div>
      <div>
        <h4 className="text-white font-bold text-sm mb-1">{title}</h4>
        <p className="text-gray-400 text-xs">{desc}</p>
      </div>
    </div>
  );
}