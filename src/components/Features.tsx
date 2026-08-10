import React from 'react';
import { FEATURES } from '../data/content';
import {
  MessageSquareText,
  FileText,
  Sparkles,
  BookOpenCheck,
  TrendingUp,
  BrainCircuit,
  ArrowRight,
  Layers
} from 'lucide-react';

interface FeaturesProps {
  onOpenDemo: (demoType: string) => void;
}

export const Features: React.FC<FeaturesProps> = ({ onOpenDemo }) => {
  // Map icon names to Lucide icon components
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'MessageSquareText':
        return <MessageSquareText className="w-6 h-6" />;
      case 'FileText':
        return <FileText className="w-6 h-6" />;
      case 'Sparkles':
        return <Sparkles className="w-6 h-6" />;
      case 'BookOpenCheck':
        return <BookOpenCheck className="w-6 h-6" />;
      case 'TrendingUp':
        return <TrendingUp className="w-6 h-6" />;
      case 'BrainCircuit':
        return <BrainCircuit className="w-6 h-6" />;
      default:
        return <Sparkles className="w-6 h-6" />;
    }
  };

  return (
    <section id="features" className="py-20 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-100/80 border border-blue-200/80 text-blue-700 text-xs font-semibold mb-3">
            <Layers className="w-3.5 h-3.5 text-blue-600" />
            <span>Intelligent Study Tools</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Comprehensive AI Features
          </h2>
          <p className="mt-4 text-slate-600 text-base sm:text-lg leading-relaxed">
            Everything you need to streamline learning, overcome academic hurdles, and prepare effectively for exams.
          </p>
        </div>

        {/* 6 Feature Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {FEATURES.map((feature, idx) => (
            <div
              key={feature.id}
              onClick={() => onOpenDemo(feature.demoType)}
              className="bg-white rounded-2xl p-7 border border-slate-200/80 shadow-xs hover:shadow-xl hover:border-blue-300 hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between group cursor-pointer relative overflow-hidden"
            >
              {/* Top Card Gradient Accent */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity" />

              <div>
                {/* Header row with icon & badge */}
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-blue-500/10 to-indigo-500/10 text-blue-600 group-hover:bg-gradient-to-tr group-hover:from-blue-600 group-hover:to-indigo-600 group-hover:text-white transition-all duration-300 flex items-center justify-center shadow-2xs">
                    {getIcon(feature.iconName)}
                  </div>
                  {feature.badge && (
                    <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-slate-100 text-slate-600 border border-slate-200/60 group-hover:bg-blue-50 group-hover:text-blue-700 group-hover:border-blue-200 transition-colors">
                      {feature.badge}
                    </span>
                  )}
                </div>

                {/* Feature Title */}
                <h3 className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors mb-2">
                  {feature.title}
                </h3>

                {/* Feature Description */}
                <p className="text-slate-600 text-sm leading-relaxed mb-6">
                  {feature.description}
                </p>
              </div>

              {/* Action Link Footer */}
              <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-blue-600 group-hover:text-blue-700">
                <span className="flex items-center gap-1">Test Demo Tool</span>
                <div className="w-7 h-7 rounded-full bg-blue-50 group-hover:bg-blue-600 group-hover:text-white flex items-center justify-center transition-all">
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* Global Demo Banner Trigger */}
        <div className="mt-12 text-center">
          <p className="text-sm text-slate-500 mb-3">Want to see all these features in action?</p>
          <button
            onClick={() => onOpenDemo('doubt')}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-slate-900 hover:bg-slate-800 text-white font-medium text-sm transition-all cursor-pointer shadow-md"
          >
            <Sparkles className="w-4 h-4 text-amber-300" />
            <span>Launch Interactive Study Studio</span>
          </button>
        </div>

      </div>
    </section>
  );
};
