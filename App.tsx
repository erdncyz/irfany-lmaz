
import React from 'react';
import { HubHeader } from './components/HubHeader';
import { LinkGrid } from './components/LinkGrid';
import { Footer } from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen relative flex flex-col items-center">
      {/* Dynamic Aesthetic Background */}
      <div className="fixed inset-0 bg-[#050505] -z-10 overflow-hidden">
        <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] bg-[#1DB954]/10 blur-[150px] rounded-full animate-float" style={{ animationDelay: '-2s' }} />
        <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-blue-900/10 blur-[130px] rounded-full animate-float" />
        <div className="absolute top-[30%] right-[10%] w-[300px] h-[300px] bg-[#1DB954]/5 blur-[100px] rounded-full animate-float" style={{ animationDelay: '-5s' }} />
      </div>

      <main className="relative z-10 w-full max-w-[580px] px-6 py-20 flex-grow flex flex-col items-center">
        <HubHeader />
        <LinkGrid />
      </main>

      <Footer />
    </div>
  );
};

export default App;
