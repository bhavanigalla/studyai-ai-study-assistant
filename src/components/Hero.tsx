import React, { useState } from 'react';
import { Sparkles, ArrowRight, Play, CheckCircle, Bot, BookOpen, FileText, Zap, Award } from 'lucide-react';

interface HeroProps {
  onStartLearning: () => void;
  onExploreFeatures: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onStartLearning, onExploreFeatures }) => {
  const [activePromptIndex, setActivePromptIndex] = useState(0);

  const samplePrompts = [
    {
      user: "Explain Neural Networks in simple terms with an everyday analogy.",
      ai: "Think of a Neural Network like a committee of specialized decision-makers. The input layer takes raw data (e.g. pixels of a cat photo), hidden layers weigh patterns (whisker shapes, ear angles), and the output layer gives the final consensus ('98% probability it's a cat').",
      topic: "Machine Learning"
    },
    {
      user: "Summarize page 12 of my Calculus notes and generate 2 practice questions.",
      ai: "Summary: The derivative measures instantaneous rate of change. Key rule: Power Rule d/dx(x^n) = n*x^(n-1).\nQ1: What is the derivative of f(x) = 4x^3?\nQ2: Find critical points where f'(x) = 0.",
      topic: "Calculus"
    },
    {
      user: "How do I implement a binary search tree insertion in Python?",
      ai: "In Python, create a Node class with left, right, and value attributes. Recursively compare the new key with current node value: if smaller, traverse left; if larger, traverse right.",
      topic: "Python Data Structures"
    }
  ];

  const currentPrompt = samplePrompts[activePromptIndex];

  return (
    <section id="home" className="relative pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden bg-slate-50/50">
      {/* Background Radial Glow Effects */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-blue-400/20 via-purple-400/20 to-indigo-300/10 blur-3xl pointer-events-none rounded-full" />
      <div className="absolute top-10 right-10 w-96 h-96 bg-blue-500/10 blur-2xl pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Content Column */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            {/* Tagline Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-100/80 border border-blue-200/80 text-blue-700 text-xs sm:text-sm font-semibold shadow-2xs">
              <Sparkles className="w-4 h-4 text-blue-600 animate-spin" style={{ animationDuration: '6s' }} />
              <span>AI-Powered Study Assistant for Students</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.12]">
              Learn Smarter.{' '}
              <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
                Study Better
              </span>{' '}
              with AI.
            </h1>

            {/* Subtitle */}
            <p className="text-lg sm:text-xl text-slate-600 max-w-2xl mx-auto lg:mx-0 font-normal leading-relaxed">
              Your intelligent study companion for understanding concepts, solving doubts, practicing quizzes, and achieving your academic goals.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <button
                onClick={onStartLearning}
                className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white font-semibold text-base shadow-lg shadow-blue-500/25 hover:shadow-xl hover:shadow-blue-500/35 hover:-translate-y-0.5 active:translate-y-0 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Start Learning</span>
                <ArrowRight className="w-5 h-5" />
              </button>

              <button
                onClick={onExploreFeatures}
                className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-white border border-slate-300 hover:border-slate-400 text-slate-800 font-semibold text-base hover:bg-slate-50 transition-all flex items-center justify-center gap-2 shadow-2xs cursor-pointer"
              >
                <Play className="w-4 h-4 text-blue-600 fill-blue-600" />
                <span>Explore Features</span>
              </button>
            </div>

            {/* Student Trust Checklist */}
            <div className="pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-y-2 gap-x-6 text-xs sm:text-sm text-slate-600 font-medium">
              <div className="flex items-center gap-1.5">
                <CheckCircle className="w-4 h-4 text-emerald-500" />
                <span>Instant Doubt Resolutions</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle className="w-4 h-4 text-emerald-500" />
                <span>PDF Document Reader</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle className="w-4 h-4 text-emerald-500" />
                <span>Adaptive Practice Quizzes</span>
              </div>
            </div>
          </div>

          {/* Right Visual Representation (AI Study Assistant Mockup) */}
          <div className="lg:col-span-5 relative">
            
            {/* Main Interactive Studio Preview Card */}
            <div className="relative mx-auto max-w-md lg:max-w-none bg-white/90 backdrop-blur-xl border border-slate-200/90 rounded-2xl p-5 sm:p-6 shadow-2xl shadow-indigo-500/10">
              
              {/* Header Bar of the Mockup */}
              <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-4">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-blue-600 to-purple-600 flex items-center justify-center text-white shadow-xs">
                    <Bot className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-800">StudyAI Assistant</h3>
                    <p className="text-[11px] text-emerald-600 font-medium flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                      Active Student Session
                    </p>
                  </div>
                </div>
                <span className="text-xs font-semibold px-2.5 py-1 rounded-md bg-blue-50 text-blue-700 border border-blue-100">
                  {currentPrompt.topic}
                </span>
              </div>

              {/* Chat Conversation Display */}
              <div className="space-y-3.5 mb-5 text-sm">
                
                {/* Student Query Bubble */}
                <div className="flex items-start gap-2.5 justify-end">
                  <div className="bg-blue-600 text-white rounded-2xl rounded-tr-xs px-4 py-2.5 max-w-[85%] shadow-xs">
                    <p className="text-xs sm:text-sm">{currentPrompt.user}</p>
                  </div>
                </div>

                {/* AI Response Bubble */}
                <div className="flex items-start gap-2.5">
                  <div className="w-7 h-7 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center shrink-0 mt-0.5">
                    <Sparkles className="w-3.5 h-3.5" />
                  </div>
                  <div className="bg-slate-100 text-slate-800 rounded-2xl rounded-tl-xs px-4 py-3 max-w-[90%] border border-slate-200/60 leading-relaxed text-xs sm:text-sm">
                    <p className="whitespace-pre-line">{currentPrompt.ai}</p>
                    <div className="mt-2.5 pt-2 border-t border-slate-200/60 flex items-center justify-between text-[11px] text-slate-500 font-medium">
                      <span className="text-blue-600 font-semibold flex items-center gap-1">
                        <Zap className="w-3 h-3" /> Step-by-step logic
                      </span>
                      <span>Verified Concept</span>
                    </div>
                  </div>
                </div>

              </div>

              {/* Sample Prompt Selector Switcher */}
              <div className="pt-2 border-t border-slate-100">
                <p className="text-[11px] text-slate-500 font-medium mb-2">Try sample student prompts:</p>
                <div className="flex flex-col gap-1.5">
                  {samplePrompts.map((item, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActivePromptIndex(idx)}
                      className={`text-left text-xs px-3 py-1.5 rounded-lg transition-all flex items-center justify-between cursor-pointer ${
                        activePromptIndex === idx
                          ? 'bg-blue-50 text-blue-700 font-semibold border border-blue-200'
                          : 'bg-slate-50 text-slate-600 hover:bg-slate-100'
                      }`}
                    >
                      <span className="truncate pr-2">{item.user}</span>
                      <span className="text-[10px] text-slate-400 shrink-0">{item.topic}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Floating Feature Badges around the mockup */}
              <div className="hidden sm:flex absolute -top-4 -right-4 bg-white border border-slate-200 shadow-lg rounded-xl p-2.5 items-center gap-2 animate-bounce" style={{ animationDuration: '4s' }}>
                <Award className="w-5 h-5 text-amber-500" />
                <div>
                  <p className="text-xs font-bold text-slate-800">Exam Ready</p>
                  <p className="text-[10px] text-slate-500">Instant Quizzes</p>
                </div>
              </div>

              <div className="hidden sm:flex absolute -bottom-5 -left-4 bg-white border border-slate-200 shadow-lg rounded-xl p-2.5 items-center gap-2">
                <FileText className="w-5 h-5 text-indigo-600" />
                <div>
                  <p className="text-xs font-bold text-slate-800">PDF Reader</p>
                  <p className="text-[10px] text-slate-500">Auto-Summaries</p>
                </div>
              </div>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
