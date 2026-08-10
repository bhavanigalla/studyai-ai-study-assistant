import React from 'react';
import { HOW_IT_WORKS_STEPS } from '../data/content';
import { HelpCircle, Lightbulb, CheckCircle2, Award, ArrowRight } from 'lucide-react';

interface HowItWorksProps {
  onStartLearning: () => void;
}

export const HowItWorks: React.FC<HowItWorksProps> = ({ onStartLearning }) => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'HelpCircle':
        return <HelpCircle className="w-6 h-6" />;
      case 'Lightbulb':
        return <Lightbulb className="w-6 h-6" />;
      case 'CheckCircle2':
        return <CheckCircle2 className="w-6 h-6" />;
      case 'Award':
        return <Award className="w-6 h-6" />;
      default:
        return <HelpCircle className="w-6 h-6" />;
    }
  };

  return (
    <section id="how-it-works" className="py-20 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-100/80 border border-indigo-200/80 text-indigo-700 text-xs font-semibold mb-3">
            <span>Simple 4-Step Methodology</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            How StudyAI Works
          </h2>
          <p className="mt-4 text-slate-600 text-base sm:text-lg leading-relaxed">
            A seamless cycle designed to transform confusion into academic mastery in four intuitive steps.
          </p>
        </div>

        {/* 4 Steps Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          
          {/* Connector line for desktop */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-200 via-indigo-300 to-purple-200 -translate-y-8 z-0" />

          {HOW_IT_WORKS_STEPS.map((step, index) => (
            <div
              key={step.step}
              className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-md hover:shadow-xl hover:border-blue-300 transition-all duration-300 relative z-10 flex flex-col justify-between group"
            >
              <div>
                {/* Step Number & Icon */}
                <div className="flex items-center justify-between mb-6">
                  <span className={`text-2xl font-black bg-gradient-to-r ${step.color} bg-clip-text text-transparent tracking-widest`}>
                    {step.step}
                  </span>
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${step.color} text-white flex items-center justify-center shadow-md shadow-indigo-500/20 group-hover:scale-110 transition-transform`}>
                    {getIcon(step.iconName)}
                  </div>
                </div>

                {/* Step Title */}
                <h3 className="text-xl font-bold text-slate-900 mb-2 tracking-tight">
                  {step.title}
                </h3>

                {/* Step Description */}
                <p className="text-slate-600 text-sm leading-relaxed mb-4">
                  {step.description}
                </p>
              </div>

              {/* Step indicator arrow for mobile/tablet */}
              {index < HOW_IT_WORKS_STEPS.length - 1 && (
                <div className="lg:hidden flex justify-center pt-2">
                  <ArrowRight className="w-5 h-5 text-slate-300 rotate-90 sm:rotate-0" />
                </div>
              )}
            </div>
          ))}

        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <button
            onClick={onStartLearning}
            className="px-8 py-3.5 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold text-base shadow-lg hover:shadow-blue-500/25 transition-all cursor-pointer inline-flex items-center gap-2"
          >
            <span>Try Step 01 Now</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
};
