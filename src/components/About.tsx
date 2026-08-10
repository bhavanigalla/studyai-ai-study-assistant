import React from 'react';
import { Target, Compass, Check, BookOpen, GraduationCap, ShieldCheck, Sparkles } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-100/80 border border-purple-200/80 text-purple-700 text-xs font-semibold mb-3">
            <Sparkles className="w-3.5 h-3.5 text-purple-600" />
            <span>Empowering Modern Education</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Your Personal AI Study Companion
          </h2>
          <p className="mt-4 text-slate-600 text-base sm:text-lg leading-relaxed">
            StudyAI is an AI-powered learning platform designed to provide college and university students with accessible, intuitive, and personalized academic assistance whenever they need it.
          </p>
        </div>

        {/* Mission and Vision Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          
          {/* Mission Card */}
          <div className="bg-gradient-to-br from-blue-50/70 via-indigo-50/40 to-white border border-blue-100 rounded-2xl p-8 hover:shadow-xl hover:border-blue-200 transition-all duration-300 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-bl-full pointer-events-none group-hover:scale-110 transition-transform" />
            <div className="w-12 h-12 rounded-xl bg-blue-600 text-white flex items-center justify-center mb-6 shadow-md shadow-blue-500/20">
              <Target className="w-6 h-6" />
            </div>
            <span className="text-xs font-bold uppercase tracking-wider text-blue-600 mb-2 block">
              Our Core Mission
            </span>
            <h3 className="text-2xl font-bold text-slate-900 mb-3">
              Accessibility for Every Learner
            </h3>
            <p className="text-slate-700 text-base font-normal leading-relaxed mb-6">
              "Make quality learning assistance accessible to every student."
            </p>
            <ul className="space-y-2.5 text-sm text-slate-600">
              <li className="flex items-center gap-2.5">
                <Check className="w-4 h-4 text-blue-600 shrink-0" />
                <span>Remove financial and geographic barriers to private tutoring.</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Check className="w-4 h-4 text-blue-600 shrink-0" />
                <span>Provide 24/7 instant doubt clarification during late-night study sessions.</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Check className="w-4 h-4 text-blue-600 shrink-0" />
                <span>Translate complex textbook jargon into crystal-clear explanations.</span>
              </li>
            </ul>
          </div>

          {/* Vision Card */}
          <div className="bg-gradient-to-br from-purple-50/70 via-indigo-50/40 to-white border border-purple-100 rounded-2xl p-8 hover:shadow-xl hover:border-purple-200 transition-all duration-300 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/5 rounded-bl-full pointer-events-none group-hover:scale-110 transition-transform" />
            <div className="w-12 h-12 rounded-xl bg-purple-600 text-white flex items-center justify-center mb-6 shadow-md shadow-purple-500/20">
              <Compass className="w-6 h-6" />
            </div>
            <span className="text-xs font-bold uppercase tracking-wider text-purple-600 mb-2 block">
              Our Future Vision
            </span>
            <h3 className="text-2xl font-bold text-slate-900 mb-3">
              Smarter & Personalized Education
            </h3>
            <p className="text-slate-700 text-base font-normal leading-relaxed mb-6">
              "Create a smarter and more personalized learning experience using AI."
            </p>
            <ul className="space-y-2.5 text-sm text-slate-600">
              <li className="flex items-center gap-2.5">
                <Check className="w-4 h-4 text-purple-600 shrink-0" />
                <span>Adapt learning paths specifically to each student's pace and style.</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Check className="w-4 h-4 text-purple-600 shrink-0" />
                <span>Empower self-directed study with real-time feedback loops.</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Check className="w-4 h-4 text-purple-600 shrink-0" />
                <span>Bridge classroom lectures with interactive AI-driven practice.</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Why Students Choose StudyAI Banner */}
        <div className="bg-slate-900 text-white rounded-2xl p-8 sm:p-10 relative overflow-hidden shadow-xl">
          <div className="absolute -right-10 -bottom-10 w-64 h-64 bg-blue-600/20 rounded-full blur-3xl pointer-events-none" />
          <div className="grid md:grid-cols-3 gap-8 relative z-10 text-center md:text-left">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-white/10 rounded-xl shrink-0 mx-auto md:mx-0">
                <GraduationCap className="w-6 h-6 text-blue-400" />
              </div>
              <div>
                <h4 className="font-bold text-lg text-white mb-1">Tailored for Higher Ed</h4>
                <p className="text-slate-300 text-xs sm:text-sm">Fine-tuned for university & college engineering, science, and math courses.</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="p-3 bg-white/10 rounded-xl shrink-0 mx-auto md:mx-0">
                <BookOpen className="w-6 h-6 text-purple-400" />
              </div>
              <div>
                <h4 className="font-bold text-lg text-white mb-1">Multi-Format Learning</h4>
                <p className="text-slate-300 text-xs sm:text-sm">Interact via text prompts, PDF document uploads, and interactive quiz modules.</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="p-3 bg-white/10 rounded-xl shrink-0 mx-auto md:mx-0">
                <ShieldCheck className="w-6 h-6 text-emerald-400" />
              </div>
              <div>
                <h4 className="font-bold text-lg text-white mb-1">Academic Integrity</h4>
                <p className="text-slate-300 text-xs sm:text-sm">Focuses on genuine comprehension, step-by-step logic, and mastery rather than shortcuts.</p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
