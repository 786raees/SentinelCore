import React from 'react';
import { Server, Database, Code, Terminal, Activity, Lock, Cpu } from '../ui/Icons';

export const TechSpecs: React.FC = () => {
  return (
    <section className="py-24 bg-dark relative overflow-hidden">
        {/* Subtle background tech pattern */}
        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(#00D4AA 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-heading font-bold mb-4">
              Enterprise-Grade <span className="text-secondary">Security Infrastructure</span>
            </h2>
            <p className="text-gray-400">Built for scale, compliance, and speed.</p>
          </div>

          {/* Architecture Diagram Visualization */}
          <div className="bg-[#0B1120] border border-gray-800 rounded-2xl p-8 mb-20 overflow-x-auto">
             <div className="min-w-[800px] flex justify-between items-center gap-8 relative">
                {/* Connecting Line */}
                <div className="absolute top-1/2 left-0 w-full h-1 bg-gray-800 -z-10"></div>
                
                {/* Stage 1 */}
                <div className="flex flex-col items-center gap-4 bg-[#0B1120] p-4">
                   <div className="text-xs font-mono text-gray-500 uppercase">Data Sources</div>
                   <div className="flex flex-col gap-2">
                      <TechBadge label="Splunk" />
                      <TechBadge label="CrowdStrike" />
                      <TechBadge label="Palo Alto" />
                   </div>
                </div>

                {/* Arrow */}
                <div className="text-gray-600">→</div>

                {/* Stage 2 */}
                <div className="flex flex-col items-center gap-4 bg-[#0B1120] p-4 border border-secondary/20 rounded-xl shadow-[0_0_20px_rgba(0,212,170,0.05)]">
                   <div className="text-xs font-mono text-secondary uppercase font-bold">Processing Layer</div>
                   <div className="flex flex-col gap-2 items-center">
                      <div className="p-3 bg-surface rounded border border-gray-700 w-48 text-center">
                         <Activity className="w-5 h-5 mx-auto mb-1 text-orange-400" />
                         <div className="text-white font-bold text-sm">Kafka</div>
                         <div className="text-[10px] text-gray-500">2.3M Events/Day</div>
                      </div>
                      <div className="p-3 bg-surface rounded border border-gray-700 w-48 text-center">
                         <Cpu className="w-5 h-5 mx-auto mb-1 text-blue-400" />
                         <div className="text-white font-bold text-sm">TensorFlow ML</div>
                         <div className="text-[10px] text-gray-500">Isolation Forest + LSTM</div>
                      </div>
                   </div>
                </div>

                {/* Arrow */}
                <div className="text-gray-600">→</div>

                {/* Stage 3 */}
                <div className="flex flex-col items-center gap-4 bg-[#0B1120] p-4">
                   <div className="text-xs font-mono text-gray-500 uppercase">Application</div>
                   <div className="flex flex-col gap-2">
                      <TechBadge label="FastAPI Backend" icon={<Server className="w-3 h-3"/>} />
                      <TechBadge label="PostgreSQL DB" icon={<Database className="w-3 h-3"/>} />
                      <TechBadge label="React Console" icon={<Code className="w-3 h-3"/>} />
                   </div>
                </div>
             </div>
             
             <div className="mt-8 flex justify-center gap-4 flex-wrap">
                <span className="px-3 py-1 bg-green-900/20 text-green-400 border border-green-900/50 rounded text-xs font-mono">SOC 2 Type II</span>
                <span className="px-3 py-1 bg-blue-900/20 text-blue-400 border border-blue-900/50 rounded text-xs font-mono">AWS GovCloud</span>
                <span className="px-3 py-1 bg-purple-900/20 text-purple-400 border border-purple-900/50 rounded text-xs font-mono">AES-256 Encrypted</span>
             </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            
            {/* Left Column - Platform Capabilities */}
            <div>
               <h3 className="text-2xl font-heading font-bold text-white mb-6">What We Built Under the Hood</h3>
               <div className="bg-[#121826] rounded-lg p-6 border border-gray-800 font-mono text-sm space-y-4">
                  <SpecItem text="Custom FastAPI microservices handling 2.3M events daily with 99.97% uptime" />
                  <SpecItem text="Elasticsearch cluster with 14TB searchable security data and 90-day hot retention" />
                  <SpecItem text="Kafka streaming pipeline processing events with sub-second latency" />
                  <SpecItem text="PostgreSQL database tracking 2,847 assets, 4,200 users, and 127,000 incidents" />
                  <SpecItem text="React dashboard with WebSocket real-time updates and D3.js threat visualizations" />
                  <SpecItem text="Kubernetes deployment with auto-scaling based on event volume" />
                  <SpecItem text="Terraform infrastructure-as-code for repeatable AWS GovCloud deployment" />
               </div>
            </div>

            {/* Right Column - Code Snippet */}
            <div>
               <div className="flex items-center justify-between mb-6">
                 <h3 className="text-2xl font-heading font-bold text-white">Detection Logic</h3>
                 <span className="text-xs font-mono text-gray-500">detection_rules.py</span>
               </div>
               
               <div className="bg-[#0F1629] rounded-lg border border-gray-800 overflow-hidden shadow-2xl">
                 <div className="flex items-center px-4 py-2 border-b border-gray-800 bg-[#0B1120]">
                    <div className="flex gap-2">
                       <div className="w-3 h-3 rounded-full bg-red-500"></div>
                       <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                       <div className="w-3 h-3 rounded-full bg-green-500"></div>
                    </div>
                 </div>
                 <div className="p-4 overflow-x-auto">
<pre className="text-xs md:text-sm font-mono leading-relaxed">
<span className="text-gray-500"># Credential Stuffing Detection</span>
<span className="text-purple-400">async def</span> <span className="text-blue-400">detect_credential_stuffing</span>(events: <span className="text-yellow-300">List</span>[AuthEvent]) -> ThreatAlert:
    velocity = <span className="text-blue-400">calculate_login_velocity</span>(events, window_minutes=<span className="text-orange-400">5</span>)
    unique_accounts = <span className="text-blue-400">count_unique_accounts</span>(events)
    geo_anomaly = <span className="text-blue-400">detect_impossible_travel</span>(events)
    
    <span className="text-purple-400">if</span> velocity > <span className="text-orange-400">50</span> <span className="text-purple-400">and</span> unique_accounts > <span className="text-orange-400">20</span> <span className="text-purple-400">and</span> geo_anomaly:
        <span className="text-purple-400">return</span> <span className="text-yellow-300">ThreatAlert</span>(
            severity=<span className="text-green-400">"CRITICAL"</span>,
            type=<span className="text-green-400">"CREDENTIAL_STUFFING"</span>,
            confidence=<span className="text-orange-400">0.94</span>,
            auto_response=<span className="text-green-400">"BLOCK_SOURCE_IP"</span>
        )
</pre>
                 </div>
               </div>
            </div>
          </div>
        </div>
    </section>
  );
};

const TechBadge: React.FC<{ label: string; icon?: React.ReactNode }> = ({ label, icon }) => (
    <div className="flex items-center gap-2 px-4 py-2 bg-surface rounded border border-gray-700 text-gray-300 text-xs font-bold w-40 justify-center">
        {icon}
        {label}
    </div>
);

const SpecItem: React.FC<{ text: string }> = ({ text }) => (
    <div className="flex items-start">
        <span className="text-secondary mr-3">➜</span>
        <span className="text-gray-400">{text}</span>
    </div>
);