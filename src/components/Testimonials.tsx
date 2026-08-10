import React from 'react';
import { TESTIMONIALS } from '../data/content';
import { Star, Quote, GraduationCap } from 'lucide-react';

export const Testimonials: React.FC = () => {
  return (
    <section className="py-20 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-100/80 border border-blue-200/80 text-blue-700 text-xs font-semibold mb-3">
            <GraduationCap className="w-3.5 h-3.5 text-blue-600" />
            <span>Student Feedback</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            What Sample Students Say
          </h2>
          <p className="mt-4 text-slate-600 text-base sm:text-lg leading-relaxed">
            Real feedback from college students testing StudyAI in their daily study routines.
          </p>
        </div>

        {/* 3 Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl p-7 border border-slate-200/80 shadow-xs hover:shadow-xl hover:border-blue-200 transition-all duration-300 flex flex-col justify-between relative group"
            >
              {/* Quote Icon Background */}
              <Quote className="w-10 h-10 text-slate-100 group-hover:text-blue-100 transition-colors absolute top-6 right-6 pointer-events-none" />

              <div>
                {/* Rating Stars */}
                <div className="flex items-center gap-1 mb-4 text-amber-400">
                  {[...Array(item.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>

                {/* Quote Text */}
                <p className="text-slate-700 text-sm leading-relaxed italic mb-6 relative z-10">
                  "{item.quote}"
                </p>
              </div>

              {/* Author Info */}
              <div className="pt-4 border-t border-slate-100 flex items-center gap-3.5">
                <div className={`w-11 h-11 rounded-full ${item.avatarBg} text-white font-bold flex items-center justify-center text-base shadow-sm shrink-0`}>
                  {item.author.charAt(0)}
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-sm">{item.author}</h3>
                  <p className="text-xs text-blue-600 font-medium">{item.role}</p>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
