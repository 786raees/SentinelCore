import React from 'react';
import { Bell, Clock, Cpu } from '../ui/Icons';

export const Problem: React.FC = () => {
  return (
    <section className="py-24 bg-dark relative overflow-hidden">
      {/* Warning Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-accent/5 to-transparent pointer-events-none"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-heading font-bold mb-6 text-white">
            Financial Institutions Are Drowning in <span className="text-accent">Security Noise</span>
          </h2>
          <p className="text-lg text-gray-400">
            Meridian's 3-person security team was buried under <span className="text-white font-mono">4,200</span> daily alerts. Real threats hid in the chaos.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <ProblemCard 
            icon={<Bell className="w-8 h-8 text-accent" />}
            title="Alert Fatigue Was Winning"
            description="Analysts spent 6 hours daily triaging alerts. 73% were false positives. The team missed a credential stuffing attack that compromised 847 member accounts in 2022."
          />
          <ProblemCard 
            icon={<Clock className="w-8 h-8 text-warning" />}
            title="Compliance Was a Nightmare"
            description="Preparing for PCI-DSS audits took 6 weeks of manual evidence gathering. Staff pulled documentation from 14 different systems. Auditors found 23 control gaps."
            color="warning"
          />
          <ProblemCard 
            icon={<Cpu className="w-8 h-8 text-accent" />}
            title="Tools Didn't Talk to Each Other"
            description="Splunk, CrowdStrike, Palo Alto, Okta, Microsoft Defender—each in its own silo. Correlating a single incident required logging into 5 different consoles."
          />
        </div>

        <div className="mt-16 max-w-4xl mx-auto">
          <div className="relative border-l-4 border-accent bg-surface/50 p-8 rounded-r-lg">
            <p className="text-xl md:text-2xl font-heading text-gray-200 italic mb-4">
              "We had $340,000 in security tools and still got breached. The tools weren't the problem—it was the gaps between them."
            </p>
            <div className="flex items-center">
              <div className="w-10 h-10 bg-gray-700 rounded-full mr-4"></div>
              <div>
                <div className="font-bold text-white">David Kowalski</div>
                <div className="text-sm text-gray-400">CISO, Meridian Federal Credit Union</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const ProblemCard: React.FC<{ icon: React.ReactNode; title: string; description: string; color?: 'accent' | 'warning' }> = ({ icon, title, description, color = 'accent' }) => (
  <div className={`bg-surface p-8 rounded-lg border border-gray-800 hover:border-${color} transition-colors duration-300 group`}>
    <div className={`mb-6 p-4 bg-${color}/10 inline-block rounded-full group-hover:bg-${color}/20 transition-colors`}>
      {icon}
    </div>
    <h3 className="text-2xl font-heading font-bold text-white mb-4">{title}</h3>
    <p className="text-gray-400 leading-relaxed">
      {description}
    </p>
  </div>
);