import React from 'react';
import { Shield } from '../ui/Icons';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-black border-t border-gray-900 pt-20 pb-10">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <Shield className="w-8 h-8 text-secondary" />
              <span className="font-heading font-bold text-xl text-white tracking-wider">SENTINEL<span className="text-secondary">CORE</span></span>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed mb-6">
              Enterprise Security Operations Platform.<br/>
              A Lexumsoft Solution.
            </p>
            <div className="flex gap-4">
              {/* Social placeholders */}
              <div className="w-8 h-8 rounded bg-gray-900 hover:bg-secondary/20 hover:text-secondary transition-colors cursor-pointer flex items-center justify-center text-gray-500">
                 <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/></svg>
              </div>
              <div className="w-8 h-8 rounded bg-gray-900 hover:bg-secondary/20 hover:text-secondary transition-colors cursor-pointer flex items-center justify-center text-gray-500">
                 <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
              </div>
            </div>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-6">Platform</h4>
            <ul className="space-y-4 text-sm text-gray-500">
              <li className="hover:text-secondary cursor-pointer transition-colors">Features</li>
              <li className="hover:text-secondary cursor-pointer transition-colors">Integrations</li>
              <li className="hover:text-secondary cursor-pointer transition-colors">Architecture</li>
              <li className="hover:text-secondary cursor-pointer transition-colors">API Documentation</li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Resources</h4>
            <ul className="space-y-4 text-sm text-gray-500">
              <li className="hover:text-secondary cursor-pointer transition-colors">Case Study: Meridian</li>
              <li className="hover:text-secondary cursor-pointer transition-colors">Whitepaper</li>
              <li className="hover:text-secondary cursor-pointer transition-colors">Security Blog</li>
              <li className="hover:text-secondary cursor-pointer transition-colors">Compliance Guides</li>
            </ul>
          </div>

          <div>
             <div className="p-6 bg-surface/50 rounded-lg border border-gray-800">
                <h4 className="text-white font-bold mb-2 text-sm">Protected by our own tech</h4>
                <p className="text-xs text-gray-500 mb-4">
                  SentinelCore dogfoods its own platform to secure our infrastructure.
                </p>
                <div className="flex gap-2 text-[10px] font-mono text-gray-400">
                   <span className="border border-gray-700 px-1 rounded">SOC 2 Type II</span>
                   <span className="border border-gray-700 px-1 rounded">ISO 27001</span>
                </div>
             </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-600">
          <div className="mb-4 md:mb-0">
             © 2024 Lexumsoft. Security Automation for the Modern Threat Landscape.
          </div>
          <div className="flex gap-6">
            <span className="hover:text-gray-400 cursor-pointer">Privacy Policy</span>
            <span className="hover:text-gray-400 cursor-pointer">Terms of Service</span>
            <span className="hover:text-gray-400 cursor-pointer">Responsible Disclosure</span>
          </div>
        </div>
      </div>
    </footer>
  );
};