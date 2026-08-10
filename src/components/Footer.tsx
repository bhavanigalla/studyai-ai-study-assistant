import React from 'react';
import { Github, Twitter, Linkedin, MessageCircle, Heart } from 'lucide-react';
import logo from '../../assets/logo.png';

export const Footer: React.FC = () => {
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetElement = document.querySelector(href);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-slate-950 text-slate-300 pt-16 pb-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-slate-800">
          
          {/* Brand Info Column */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl overflow-hidden flex items-center justify-center bg-white border border-slate-800 shadow-md">
                <img src={logo} alt="StudyAI Logo" className="w-full h-full object-cover" />
              </div>
              <span className="text-xl font-bold tracking-tight text-white">
                Study<span className="text-blue-500">AI</span>
              </span>
            </div>

            <p className="text-slate-400 text-sm max-w-sm leading-relaxed">
              "Learn smarter. Study better with AI."
            </p>

            <p className="text-xs text-slate-500 leading-relaxed">
              An AI-powered academic study companion designed for college and university students to clarify doubts, generate practice quizzes, summarize PDF lecture notes, and track learning progress.
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href="#home"
                aria-label="GitHub"
                className="w-9 h-9 rounded-lg bg-slate-900 border border-slate-800 hover:border-slate-600 hover:text-white flex items-center justify-center transition-colors text-slate-400"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href="#home"
                aria-label="Twitter"
                className="w-9 h-9 rounded-lg bg-slate-900 border border-slate-800 hover:border-slate-600 hover:text-white flex items-center justify-center transition-colors text-slate-400"
              >
                <Twitter className="w-4 h-4" />
              </a>
              <a
                href="#home"
                aria-label="LinkedIn"
                className="w-9 h-9 rounded-lg bg-slate-900 border border-slate-800 hover:border-slate-600 hover:text-white flex items-center justify-center transition-colors text-slate-400"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="#home"
                aria-label="Discord"
                className="w-9 h-9 rounded-lg bg-slate-900 border border-slate-800 hover:border-slate-600 hover:text-white flex items-center justify-center transition-colors text-slate-400"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links Column */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="#home"
                  onClick={(e) => handleNavClick(e, '#home')}
                  className="hover:text-blue-400 transition-colors"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#about"
                  onClick={(e) => handleNavClick(e, '#about')}
                  className="hover:text-blue-400 transition-colors"
                >
                  About StudyAI
                </a>
              </li>
              <li>
                <a
                  href="#features"
                  onClick={(e) => handleNavClick(e, '#features')}
                  className="hover:text-blue-400 transition-colors"
                >
                  AI Features
                </a>
              </li>
              <li>
                <a
                  href="#how-it-works"
                  onClick={(e) => handleNavClick(e, '#how-it-works')}
                  className="hover:text-blue-400 transition-colors"
                >
                  How It Works
                </a>
              </li>
              <li>
                <a
                  href="#subjects"
                  onClick={(e) => handleNavClick(e, '#subjects')}
                  className="hover:text-blue-400 transition-colors"
                >
                  Supported Subjects
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  onClick={(e) => handleNavClick(e, '#contact')}
                  className="hover:text-blue-400 transition-colors"
                >
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          {/* Supported Subjects Quick Tags */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">Top Subjects</h4>
            <div className="flex flex-wrap gap-2 text-xs">
              <span className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-slate-300">
                Python
              </span>
              <span className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-slate-300">
                Data Science
              </span>
              <span className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-slate-300">
                Artificial Intelligence
              </span>
              <span className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-slate-300">
                Machine Learning
              </span>
              <span className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-slate-300">
                Mathematics
              </span>
              <span className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-slate-300">
                Computer Networks
              </span>
              <span className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-slate-300">
                Database Management
              </span>
              <span className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-slate-300">
                Cloud Computing
              </span>
            </div>
          </div>

        </div>

        {/* Copyright & Disclaimer Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© 2026 StudyAI. Educational demo project.</p>
          <p className="flex items-center gap-1">
            Built for Internship Task 3 <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" /> AI Study Assistant
          </p>
        </div>

      </div>
    </footer>
  );
};
