import React, { useState } from 'react';
import { 
  Globe, Shield, LayoutDashboard, Users, FileCheck, 
  BarChart, Bell, Search, Menu, Target, Zap 
} from '../ui/Icons';

// Mock Data for the visual representation
const threats = [
  { id: 1, type: "Credential Stuffing", source: "192.168.45.22", target: "Auth Server", sev: "CRITICAL", time: "2s ago" },
  { id: 2, type: "Lateral Movement", source: "Workstation-84", target: "DB-Payroll", sev: "HIGH", time: "45s ago" },
  { id: 3, type: "API Anomaly", source: "Gateway-01", target: "Member-API", sev: "MEDIUM", time: "2m ago" },
];

export const Dashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'overview' | 'response' | 'compliance'>('overview');

  return (
    <section className="py-24 bg-dark relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-heading font-bold mb-4">
            See Everything. <span className="text-secondary">Respond Instantly.</span>
          </h2>
          <p className="text-gray-400">The same dashboard Meridian's security team uses to protect 340,000 member accounts.</p>
        </div>

        {/* Tab Controls */}
        <div className="flex justify-center mb-8">
          <div className="bg-surface border border-gray-800 p-1 rounded-lg inline-flex">
            <button 
              onClick={() => setActiveTab('overview')}
              className={`px-6 py-2 rounded-md text-sm font-medium transition-all ${activeTab === 'overview' ? 'bg-secondary/20 text-secondary' : 'text-gray-400 hover:text-white'}`}
            >
              Threat Overview
            </button>
            <button 
              onClick={() => setActiveTab('response')}
              className={`px-6 py-2 rounded-md text-sm font-medium transition-all ${activeTab === 'response' ? 'bg-secondary/20 text-secondary' : 'text-gray-400 hover:text-white'}`}
            >
              Incident Response
            </button>
            <button 
              onClick={() => setActiveTab('compliance')}
              className={`px-6 py-2 rounded-md text-sm font-medium transition-all ${activeTab === 'compliance' ? 'bg-secondary/20 text-secondary' : 'text-gray-400 hover:text-white'}`}
            >
              Compliance Center
            </button>
          </div>
        </div>

        {/* Dashboard Mockup Container */}
        <div className="relative max-w-6xl mx-auto rounded-xl overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.5)] border border-gray-800 bg-[#0B1120]">
          
          {/* Top Bar */}
          <div className="h-14 border-b border-gray-800 flex items-center px-4 justify-between bg-[#0F1629]">
            <div className="flex items-center gap-4">
              <Menu className="w-5 h-5 text-gray-400" />
              <div className="font-heading font-bold text-white tracking-wider">SENTINEL<span className="text-secondary">CORE</span></div>
            </div>
            <div className="flex-1 max-w-md mx-8">
              <div className="relative">
                <Search className="w-4 h-4 absolute left-3 top-2.5 text-gray-500" />
                <input type="text" placeholder="Search assets, IPs, or events..." className="w-full bg-dark border border-gray-700 rounded-md py-1.5 pl-9 text-sm text-gray-300 focus:outline-none focus:border-secondary" />
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="relative">
                <Bell className="w-5 h-5 text-gray-400" />
                <span className="absolute -top-1 -right-1 w-2 h-2 bg-accent rounded-full animate-pulse"></span>
              </div>
              <div className="w-8 h-8 rounded-full bg-secondary/20 flex items-center justify-center text-secondary font-bold text-xs">DK</div>
            </div>
          </div>

          <div className="flex h-[600px]">
            {/* Sidebar */}
            <div className="w-64 border-r border-gray-800 bg-[#0E1525] hidden md:flex flex-col py-6">
              <div className="space-y-1 px-3">
                <SidebarItem icon={<Globe />} label="Threat Map" active={activeTab === 'overview'} />
                <SidebarItem icon={<Target />} label="Incidents" active={activeTab === 'response'} />
                <SidebarItem icon={<Users />} label="Users (UEBA)" />
                <SidebarItem icon={<FileCheck />} label="Compliance" active={activeTab === 'compliance'} />
                <SidebarItem icon={<LayoutDashboard />} label="Reports" />
              </div>
            </div>

            {/* Main Content Area */}
            <div className="flex-1 bg-[#0A0F1C] p-6 overflow-y-auto">
              {activeTab === 'overview' && (
                <div className="space-y-6">
                  {/* KPI Cards */}
                  <div className="grid grid-cols-4 gap-4">
                    <KPICard title="Active Threats" value="3" sub="CRITICAL" color="text-accent" />
                    <KPICard title="Assets Monitored" value="2,847" sub="Online" color="text-secondary" />
                    <KPICard title="Risk Score" value="72" sub="/ 100" color="text-warning" />
                    <KPICard title="Compliance" value="98.4%" sub="PCI-DSS" color="text-green-400" />
                  </div>

                  <div className="grid grid-cols-3 gap-6 h-96">
                    {/* Map Mockup */}
                    <div className="col-span-2 bg-[#121826] rounded-lg border border-gray-800 p-4 relative overflow-hidden group">
                      <div className="absolute inset-0 opacity-20 bg-[url('https://upload.wikimedia.org/wikipedia/commons/e/ec/World_map_blank_without_borders.svg')] bg-cover bg-center bg-no-repeat"></div>
                      <div className="absolute top-1/2 left-1/2 w-2 h-2 bg-secondary rounded-full animate-ping"></div>
                      <div className="absolute top-1/3 left-1/4 w-2 h-2 bg-accent rounded-full animate-pulse"></div>
                      <div className="absolute bottom-1/4 right-1/3 w-2 h-2 bg-accent rounded-full animate-pulse"></div>
                      <h3 className="relative z-10 text-sm font-mono text-gray-400 mb-4">GLOBAL THREAT ORIGINS</h3>
                      
                      {/* Live connector lines (simulated) */}
                      <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-40">
                        <path d="M 200 150 Q 400 100 600 300" stroke="#FF4757" strokeWidth="1" fill="none" strokeDasharray="5,5" className="animate-pulse" />
                      </svg>
                    </div>

                    {/* Feed */}
                    <div className="bg-[#121826] rounded-lg border border-gray-800 p-4 flex flex-col">
                      <h3 className="text-sm font-mono text-gray-400 mb-4 flex justify-between items-center">
                        <span>LIVE ALERTS</span>
                        <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                      </h3>
                      <div className="flex-1 space-y-3 overflow-hidden">
                        {threats.map((t) => (
                          <div key={t.id} className="p-3 bg-dark/50 border-l-2 border-accent rounded-r flex flex-col gap-1 text-xs">
                            <div className="flex justify-between items-center font-bold text-gray-300">
                              <span>{t.type}</span>
                              <span className="text-accent">{t.sev}</span>
                            </div>
                            <div className="text-gray-500 font-mono">{t.source} → {t.target}</div>
                            <div className="text-right text-[10px] text-gray-600">{t.time}</div>
                          </div>
                        ))}
                        <div className="p-3 bg-dark/50 border-l-2 border-warning rounded-r flex flex-col gap-1 text-xs opacity-60">
                           <div className="flex justify-between items-center font-bold text-gray-300">
                              <span>Privilege Escalation</span>
                              <span className="text-warning">HIGH</span>
                            </div>
                            <div className="text-gray-500 font-mono">User: J.Doe</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'response' && (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-6 animate-pulse-slow">
                    <Zap className="w-16 h-16 text-secondary mb-4" />
                    <h3 className="text-2xl text-white font-heading">Automated Playbook Execution</h3>
                    <div className="w-full max-w-2xl bg-[#121826] p-6 rounded border border-gray-800 text-left font-mono text-xs md:text-sm space-y-2 text-gray-400">
                        <p className="text-green-500">> DETECTED: Brute Force Attack (IP: 45.22.19.11)</p>
                        <p className="text-blue-400">> ACTION: Triggering 'Block IP' Playbook...</p>
                        <p>> Step 1: Update Firewall Rule (Palo Alto) ... <span className="text-green-500">SUCCESS</span></p>
                        <p>> Step 2: Terminate Active Sessions (Okta) ... <span className="text-green-500">SUCCESS</span></p>
                        <p>> Step 3: Create JIRA Ticket (OPS-4421) ... <span className="text-green-500">SUCCESS</span></p>
                        <p className="text-secondary">> RESPONSE COMPLETE in 1.4s</p>
                    </div>
                </div>
              )}

              {activeTab === 'compliance' && (
                <div className="grid grid-cols-3 gap-6">
                    <div className="col-span-3 bg-[#121826] p-6 rounded border border-gray-800">
                        <h3 className="text-white font-bold mb-4">PCI-DSS 4.0 Compliance Status</h3>
                        <div className="w-full bg-gray-800 h-4 rounded-full overflow-hidden">
                            <div className="bg-secondary h-full w-[98.4%]"></div>
                        </div>
                        <div className="flex justify-between mt-2 text-xs font-mono text-gray-400">
                            <span>Requirement 1-12</span>
                            <span className="text-secondary">98.4% PASSING</span>
                        </div>
                    </div>
                    {[1,2,3].map(i => (
                        <div key={i} className="bg-[#121826] p-4 rounded border border-gray-800 flex flex-col gap-2">
                             <div className="text-xs text-gray-500 font-mono uppercase">Control 3.{i}</div>
                             <div className="text-white font-bold text-sm">Protect Stored Account Data</div>
                             <div className="mt-auto pt-4 flex items-center text-green-500 text-xs">
                                <FileCheck className="w-3 h-3 mr-1" />
                                Automated Evidence Collected
                             </div>
                        </div>
                    ))}
                </div>
              )}

            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const SidebarItem: React.FC<{ icon: React.ReactNode; label: string; active?: boolean }> = ({ icon, label, active }) => (
  <div className={`flex items-center px-3 py-2 rounded-md cursor-pointer transition-colors ${active ? 'bg-secondary/10 text-secondary' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}>
    {React.cloneElement(icon as React.ReactElement, { className: 'w-4 h-4 mr-3' })}
    <span className="text-sm font-medium">{label}</span>
  </div>
);

const KPICard: React.FC<{ title: string; value: string; sub: string; color: string }> = ({ title, value, sub, color }) => (
  <div className="bg-[#121826] p-4 rounded-lg border border-gray-800">
    <div className="text-xs text-gray-500 font-mono uppercase mb-2">{title}</div>
    <div className="flex items-end gap-2">
      <div className={`text-2xl font-bold text-white`}>{value}</div>
      <div className={`text-xs font-bold mb-1 ${color}`}>{sub}</div>
    </div>
  </div>
);