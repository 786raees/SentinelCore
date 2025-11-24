import React from 'react';
import { Hero } from './components/sections/Hero';
import { Problem } from './components/sections/Problem';
import { Solution } from './components/sections/Solution';
import { Dashboard } from './components/sections/Dashboard';
import { DetectionEngine } from './components/sections/DetectionEngine';
import { TechSpecs } from './components/sections/TechSpecs';
import { Results } from './components/sections/Results';
import { Cta } from './components/sections/Cta';
import { Footer } from './components/sections/Footer';
import { Shield, Menu } from './components/ui/Icons';

function App() {
  const [isScrolled, setIsScrolled] = React.useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-primary text-gray-200 font-sans selection:bg-secondary selection:text-primary">
      
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-primary/90 backdrop-blur-md border-b border-gray-800 py-3' : 'bg-transparent py-6'}`}>
        <div className="container mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
             <Shield className="w-8 h-8 text-secondary" />
             <div className="font-heading font-bold text-xl text-white tracking-wider">SENTINEL<span className="text-secondary">CORE</span></div>
          </div>
          
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-400">
             <a href="#" className="hover:text-white transition-colors">Platform</a>
             <a href="#" className="hover:text-white transition-colors">Solutions</a>
             <a href="#" className="hover:text-white transition-colors">Case Study</a>
             <a href="#" className="hover:text-white transition-colors">Resources</a>
             <button className="px-5 py-2 bg-secondary/10 text-secondary border border-secondary/50 rounded hover:bg-secondary hover:text-primary transition-all font-bold">
                Request Assessment
             </button>
          </div>

          <div className="md:hidden">
             <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-white">
                <Menu />
             </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main>
        <Hero />
        <Problem />
        <Solution />
        <Dashboard />
        <DetectionEngine />
        <Results />
        <TechSpecs />
        <Cta />
      </main>

      <Footer />

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
         <div className="fixed inset-0 z-50 bg-primary/95 backdrop-blur flex items-center justify-center animate-fade-in">
            <button onClick={() => setMobileMenuOpen(false)} className="absolute top-6 right-6 text-white">Close</button>
            <div className="flex flex-col gap-8 text-center text-2xl font-bold text-white">
               <a href="#" onClick={() => setMobileMenuOpen(false)}>Platform</a>
               <a href="#" onClick={() => setMobileMenuOpen(false)}>Solutions</a>
               <a href="#" onClick={() => setMobileMenuOpen(false)}>Case Study</a>
               <button className="text-secondary border border-secondary px-8 py-3 rounded">Request Assessment</button>
            </div>
         </div>
      )}
    </div>
  );
}

export default App;