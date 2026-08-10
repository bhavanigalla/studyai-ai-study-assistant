import React from 'react';
import { Sparkles, ArrowRight, Zap, Check } from 'lucide-react';

interface CallToActionProps {
  onStartLearning: () => void;
}

export const CallToAction: React.FC<CallToActionProps> = ({ onStartLearning }) => {
  return (
    <section className="py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-700 rounded-3xl p-8 sm:p-12 lg:p-16 text-white text-center relative overflow-hidden shadow-2xl">
          
          {/* Background Decorative Circles */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-white/10 rounded-full blur-2xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-purple-500/20 rounded-full blur-2xl pointer-events-none" />

          <div className="relative z-10 max-w-3xl mx-auto space-y-6">
            
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-amber-300 text-xs font-semibold">
              <Sparkles className="w-4 h-4" />
              <span>Transform Your Study Sessions Today</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight">
              Ready to Study Smarter?
            </h2>

            <p className="text-blue-100 text-base sm:text-lg max-w-xl mx-auto leading-relaxed">
              Start your AI-powered learning journey with StudyAI and master difficult subjects with confidence.
            </p>

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={onStartLearning}
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-white text-blue-700 font-bold text-base hover:bg-slate-50 shadow-xl hover:shadow-2xl transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Zap className="w-5 h-5 text-amber-500 fill-amber-500" />
                <span>Start Learning</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>

            {/* Quick guarantees */}
            <div className="pt-6 border-t border-white/10 flex flex-wrap items-center justify-center gap-y-2 gap-x-8 text-xs text-blue-100 font-medium">
              <span className="flex items-center gap-1.5">
                <Check className="w-4 h-4 text-amber-300" /> No Registration Required for Demo
              </span>
              <span className="flex items-center gap-1.5">
                <Check className="w-4 h-4 text-amber-300" /> Free Academic Tool Preview
              </span>
              <span className="flex items-center gap-1.5">
                <Check className="w-4 h-4 text-amber-300" /> Instant Response Time
              </span>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
