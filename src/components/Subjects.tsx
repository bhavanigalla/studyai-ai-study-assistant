import React, { useState } from 'react';
import { SUBJECTS } from '../data/content';
import { SubjectItem } from '../types';
import {
  Code,
  BarChart3,
  Bot,
  Cpu,
  Binary,
  Network,
  Database,
  Cloud,
  ChevronRight,
  BookOpen,
  HelpCircle,
  X,
  Sparkles
} from 'lucide-react';

interface SubjectsProps {
  onSelectSubject: (subjectName: string) => void;
}

export const Subjects: React.FC<SubjectsProps> = ({ onSelectSubject }) => {
  const [selectedSubjectModal, setSelectedSubjectModal] = useState<SubjectItem | null>(null);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Code':
        return <Code className="w-5 h-5" />;
      case 'BarChart3':
        return <BarChart3 className="w-5 h-5" />;
      case 'Bot':
        return <Bot className="w-5 h-5" />;
      case 'Cpu':
        return <Cpu className="w-5 h-5" />;
      case 'Binary':
        return <Binary className="w-5 h-5" />;
      case 'Network':
        return <Network className="w-5 h-5" />;
      case 'Database':
        return <Database className="w-5 h-5" />;
      case 'Cloud':
        return <Cloud className="w-5 h-5" />;
      default:
        return <BookOpen className="w-5 h-5" />;
    }
  };

  return (
    <section id="subjects" className="py-20 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-100/80 border border-blue-200/80 text-blue-700 text-xs font-semibold mb-3">
            <BookOpen className="w-3.5 h-3.5 text-blue-600" />
            <span>Academic Curriculum Coverage</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Supported Subjects & Domains
          </h2>
          <p className="mt-4 text-slate-600 text-base sm:text-lg leading-relaxed">
            Tailored study modules covering key engineering, computer science, analytics, and core mathematics subjects.
          </p>
        </div>

        {/* 8 Subject Cards Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SUBJECTS.map((subject) => (
            <div
              key={subject.id}
              className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs hover:shadow-lg hover:border-blue-300 transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                {/* Icon & Category Tag */}
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors flex items-center justify-center">
                    {getIcon(subject.iconName)}
                  </div>
                  <span className="text-[11px] font-semibold text-slate-500 bg-slate-100 px-2.5 py-1 rounded-full">
                    {subject.category}
                  </span>
                </div>

                {/* Name */}
                <h3 className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors mb-2">
                  {subject.name}
                </h3>

                {/* Description */}
                <p className="text-slate-600 text-xs leading-relaxed mb-4 line-clamp-2">
                  {subject.description}
                </p>

                {/* Popular Topics Tags */}
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {subject.popularTopics.slice(0, 3).map((topic, i) => (
                    <span
                      key={i}
                      className="text-[10px] font-medium bg-slate-50 text-slate-600 border border-slate-200/60 px-2 py-0.5 rounded-md"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
              </div>

              {/* Subject Card Footer Actions */}
              <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
                <button
                  onClick={() => setSelectedSubjectModal(subject)}
                  className="text-xs font-semibold text-slate-600 hover:text-blue-600 transition-colors cursor-pointer"
                >
                  View Sample Q&A
                </button>

                <button
                  onClick={() => onSelectSubject(subject.name)}
                  className="p-2 rounded-lg bg-blue-50 hover:bg-blue-600 text-blue-600 hover:text-white transition-all cursor-pointer"
                  title={`Study ${subject.name} now`}
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

            </div>
          ))}
        </div>

        {/* Modal preview for a subject sample Q&A */}
        {selectedSubjectModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200">
            <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 relative">
              <button
                onClick={() => setSelectedSubjectModal(null)}
                className="absolute top-4 right-4 p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center">
                  {getIcon(selectedSubjectModal.iconName)}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900">{selectedSubjectModal.name}</h3>
                  <p className="text-xs text-slate-500">{selectedSubjectModal.category}</p>
                </div>
              </div>

              <p className="text-xs text-slate-600 mb-4">{selectedSubjectModal.description}</p>

              <div className="bg-slate-50 rounded-xl p-4 border border-slate-200 mb-5 space-y-2">
                <div className="flex items-start gap-2">
                  <HelpCircle className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                  <p className="text-xs font-bold text-slate-800">Sample Academic Question:</p>
                </div>
                <p className="text-xs text-slate-700 italic pl-6">{selectedSubjectModal.sampleQuestion}</p>
                
                <div className="pt-2 border-t border-slate-200 text-xs">
                  <span className="font-semibold text-indigo-600 flex items-center gap-1 mb-1">
                    <Sparkles className="w-3 h-3" /> StudyAI Logic Breakdown:
                  </span>
                  <p className="text-slate-600 leading-relaxed pl-4">{selectedSubjectModal.sampleAnswer}</p>
                </div>
              </div>

              <div className="flex justify-end gap-3">
                <button
                  onClick={() => setSelectedSubjectModal(null)}
                  className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-lg"
                >
                  Close
                </button>
                <button
                  onClick={() => {
                    const name = selectedSubjectModal.name;
                    setSelectedSubjectModal(null);
                    onSelectSubject(name);
                  }}
                  className="px-4 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-xs flex items-center gap-1.5"
                >
                  <span>Practice {selectedSubjectModal.name}</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
