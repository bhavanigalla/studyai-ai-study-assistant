import React from 'react';
import { DEMO_STATISTICS } from '../data/content';
import { Users, HelpCircle, FileCheck, ThumbsUp, Info } from 'lucide-react';

export const DemoStatistics: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Users':
        return <Users className="w-6 h-6" />;
      case 'HelpCircle':
        return <HelpCircle className="w-6 h-6" />;
      case 'FileCheck':
        return <FileCheck className="w-6 h-6" />;
      case 'ThumbsUp':
        return <ThumbsUp className="w-6 h-6" />;
      default:
        return <Users className="w-6 h-6" />;
    }
  };

  return (
    <section className="py-16 bg-gradient-to-r from-blue-900 via-indigo-900 to-purple-950 text-white relative overflow-hidden">
      
      {/* Decorative Glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 blur-3xl rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500/10 blur-3xl rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header with explicit DEMO Disclaimer */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-200 text-xs font-semibold mb-3">
            <Info className="w-3.5 h-3.5 text-amber-300" />
            <span>Prototype Evaluation Metrics (Demo Sample Data)</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Demonstration Impact Stats
          </h2>
          <p className="text-xs sm:text-sm text-blue-200 mt-2">
            Simulated performance benchmark metrics showcasing platform capability for internship demonstration.
          </p>
        </div>

        {/* 4 Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
          {DEMO_STATISTICS.map((stat, idx) => (
            <div
              key={idx}
              className="bg-white/10 backdrop-blur-md border border-white/10 rounded-2xl p-6 hover:bg-white/15 transition-all duration-300 group"
            >
              <div className="w-12 h-12 rounded-xl bg-blue-500/20 text-amber-300 mx-auto flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                {getIcon(stat.iconName)}
              </div>
              
              <div className="text-3xl sm:text-4xl font-black text-white tracking-tight mb-1">
                {stat.value}
              </div>

              <div className="text-sm font-bold text-amber-300 uppercase tracking-wider mb-2">
                {stat.label}
              </div>

              <p className="text-slate-300 text-[11px] leading-relaxed max-w-[200px] mx-auto">
                {stat.description}
              </p>
            </div>
          ))}
        </div>

        {/* Footnote statement */}
        <div className="mt-8 text-center text-[11px] text-blue-300/80">
          *Note: All figures displayed above are sample demonstration metrics prepared for Task 3 internship showcase.
        </div>

      </div>
    </section>
  );
};
