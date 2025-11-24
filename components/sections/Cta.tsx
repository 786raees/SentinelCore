import React from 'react';
import { Download } from '../ui/Icons';

export const Cta: React.FC = () => {
  return (
    <section className="py-24 relative overflow-hidden bg-black">
       {/* Animated Gradient Mesh */}
       <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 via-primary to-black pointer-events-none"></div>
       <div className="absolute top-0 right-0 w-96 h-96 bg-secondary/10 blur-[100px] animate-pulse-slow"></div>
       <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/5 blur-[100px] animate-pulse-slow" style={{ animationDelay: '2s' }}></div>

       <div className="container mx-auto px-6 relative z-10 text-center">
          <h2 className="text-4xl md:text-6xl font-heading font-bold mb-6 text-white">
             Ready to See What's <br/>
             <span className="text-secondary">Hiding in Your Network?</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-10">
             Get a complimentary security posture assessment and see how SentinelCore can transform your security operations.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-12">
             <button className="relative px-8 py-4 bg-secondary text-primary font-heading font-bold text-lg rounded shadow-[0_0_20px_rgba(0,212,170,0.4)] hover:shadow-[0_0_40px_rgba(0,212,170,0.6)] hover:scale-105 transition-all duration-300">
                Request Security Assessment
                <span className="absolute inset-0 bg-white/20 animate-pulse rounded"></span>
             </button>
             
             <button className="flex items-center px-8 py-4 bg-transparent border border-gray-700 text-gray-300 font-heading font-bold text-lg rounded hover:border-white hover:text-white transition-all">
                <Download className="w-5 h-5 mr-2" />
                Download Technical Whitepaper
             </button>
          </div>

          <p className="text-sm text-gray-500">
             or contact <span className="text-white border-b border-gray-600 hover:border-secondary transition-colors cursor-pointer">waqar@lexumsoft.com</span> for enterprise inquiries
          </p>
          
          <div className="mt-16 pt-16 border-t border-gray-900">
             <p className="text-sm font-bold text-gray-600 uppercase tracking-widest mb-6">Trusted by financial institutions protecting $12B+ in assets</p>
             <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-40 grayscale hover:grayscale-0 transition-all duration-500">
                {/* Placeholders for logos as text for now, styled to look like logos */}
                <div className="text-xl font-heading font-bold text-white">AWS GovCloud</div>
                <div className="text-xl font-heading font-bold text-white">SOC 2 Certified</div>
                <div className="text-xl font-heading font-bold text-white">MITRE ATT&CK</div>
                <div className="text-xl font-heading font-bold text-white">PCI-DSS</div>
             </div>
          </div>
       </div>
    </section>
  );
};