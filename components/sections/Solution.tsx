import React from 'react';
import { Cpu, Zap, LayoutDashboard, Users, FileCheck, Eye } from '../ui/Icons';

export const Solution: React.FC = () => {
  return (
    <section className="py-24 bg-primary relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-heading font-bold mb-6">
            One Platform. Complete Visibility. <span className="text-secondary">Automated Response.</span>
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            SentinelCore unifies your security stack, learns your environment, and responds to threats before your team finishes their coffee.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <FeatureCard 
            icon={<Cpu />}
            title="ML-Powered Threat Detection"
            desc="Our Isolation Forest and LSTM models analyze 2.3 million events daily, identifying attack patterns specific to financial services. Trained on MITRE ATT&CK framework tactics."
          />
          <FeatureCard 
            icon={<Zap />}
            title="Automated Incident Response"
            desc="Playbook-driven remediation executes in seconds. Compromised credentials trigger automatic password resets, session termination, and MFA re-enrollment."
          />
          <FeatureCard 
            icon={<LayoutDashboard />}
            title="Unified Security Dashboard"
            desc="One pane of glass for Splunk, CrowdStrike, Palo Alto, Okta, and Defender. Cross-correlate events without switching consoles or writing complex queries."
          />
          <FeatureCard 
            icon={<Users />}
            title="Behavioral Analytics (UEBA)"
            desc="Baseline normal behavior for every user. Detect impossible travel, unusual access patterns, and privilege escalation attempts that signature-based tools miss."
          />
          <FeatureCard 
            icon={<FileCheck />}
            title="Continuous Compliance"
            desc="Auto-generate evidence for PCI-DSS, SOX, and GLBA. Map security events to requirements in real-time. Auditors get read-only dashboards instead of spreadsheets."
          />
          <FeatureCard 
            icon={<Eye />}
            title="Dark Web Intelligence"
            desc="Continuous monitoring of underground forums, paste sites, and marketplaces for compromised credentials and emerging threats targeting your organization."
          />
        </div>
      </div>
    </section>
  );
};

const FeatureCard: React.FC<{ icon: React.ReactNode; title: string; desc: string }> = ({ icon, title, desc }) => (
  <div className="group p-8 bg-surface/50 border border-gray-800 hover:border-secondary/50 rounded-xl transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,212,170,0.1)] hover:-translate-y-1">
    <div className="w-12 h-12 bg-gray-900 rounded-lg flex items-center justify-center text-secondary mb-6 group-hover:scale-110 transition-transform">
      {React.cloneElement(icon as React.ReactElement, { className: 'w-6 h-6' })}
    </div>
    <h3 className="text-xl font-heading font-bold text-white mb-3 group-hover:text-secondary transition-colors">{title}</h3>
    <p className="text-gray-400 text-sm leading-relaxed border-l-2 border-transparent group-hover:border-secondary/30 pl-0 group-hover:pl-3 transition-all duration-300">
      {desc}
    </p>
  </div>
);