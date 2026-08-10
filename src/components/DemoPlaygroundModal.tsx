import React, { useState } from 'react';
import {
  X,
  Sparkles,
  MessageSquareText,
  FileText,
  HelpCircle,
  BookOpenCheck,
  TrendingUp,
  BrainCircuit,
  Send,
  Upload,
  CheckCircle2,
  XCircle,
  RefreshCw,
  Award,
  Calendar,
  Flame,
  Check
} from 'lucide-react';
import { SAMPLE_QUIZZES, SAMPLE_DOUBTS } from '../data/content';

interface DemoPlaygroundModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialTab?: string;
  initialSubject?: string;
}

export const DemoPlaygroundModal: React.FC<DemoPlaygroundModalProps> = ({
  isOpen,
  onClose,
  initialTab = 'doubt',
  initialSubject,
}) => {
  const [activeTab, setActiveTab] = useState(initialTab);

  // Doubt solver state
  const [questionInput, setQuestionInput] = useState('');
  const [selectedTopic, setSelectedTopic] = useState(initialSubject || 'General Academic');
  const [isThinking, setIsThinking] = useState(false);
  const [doubtResponse, setDoubtResponse] = useState<string | null>(null);

  // PDF Q&A State
  const [uploadedFileName, setUploadedFileName] = useState<string | null>(null);
  const [pdfSummary, setPdfSummary] = useState<string | null>(null);

  // Quiz state
  const [quizSubject, setQuizSubject] = useState(initialSubject?.toLowerCase().includes('python') ? 'python' : 'python');
  const [userAnswers, setUserAnswers] = useState<Record<number, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  // Smart Notes state
  const [notesTopic, setNotesTopic] = useState(initialSubject || 'Python Data Structures');
  const [generatedNotes, setGeneratedNotes] = useState<string | null>(null);

  // Recommendation Goal state
  const [studentGoal, setStudentGoal] = useState('Ace upcoming midterms in Data Science & Machine Learning');
  const [recommendationPlan, setRecommendationPlan] = useState<string[] | null>(null);

  if (!isOpen) return null;

  // Handle Doubt Solver
  const handleSolveDoubt = (e?: React.FormEvent, customQuestion?: string) => {
    if (e) e.preventDefault();
    const q = customQuestion || questionInput;
    if (!q.trim()) return;

    setIsThinking(true);
    setDoubtResponse(null);

    setTimeout(() => {
      setIsThinking(false);
      // Find matching doubt or generate structured simulated response
      const match = SAMPLE_DOUBTS.find((d) =>
        d.question.toLowerCase().includes(q.toLowerCase().substring(0, 10))
      );

      if (match) {
        setDoubtResponse(match.answer);
      } else {
        setDoubtResponse(
          `Concept Analysis for: "${q}"\n\n• Definition & Overview:\nThis topic is a fundamental concept in ${selectedTopic}. It involves understanding key theoretical principles and applying them systematically.\n\n• Step-by-Step Explanation:\n1. Foundation: Establish the core rules and initial conditions.\n2. Application: Process data or execute operations according to standard formulas.\n3. Conclusion: Evaluate the result for accuracy and edge cases.\n\n• Key Takeaway:\nMastering this concept provides a strong basis for exam questions and practical problem-solving in ${selectedTopic}.`
        );
      }
    }, 700);
  };

  // Handle PDF Upload Simulation
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setUploadedFileName(file.name);
      setPdfSummary(
        `Document Analysis for "${file.name}":\n\n1. Key Executive Summary:\nThis document covers essential lecture materials, core definitions, and formula derivations.\n\n2. Key Topics Extracted:\n• Chapter 1: Basic Principles & Definitions\n• Chapter 2: Mathematical / Algorithmic Formulations\n• Chapter 3: Practical Code Examples & Case Studies\n\n3. Suggested Practice Question:\n"What are the top 3 constraints mentioned in Section 2 of this document?"`
      );
    }
  };

  // Handle Quiz Submission
  const handleQuizSubmit = () => {
    setQuizSubmitted(true);
  };

  const handleResetQuiz = () => {
    setUserAnswers({});
    setQuizSubmitted(false);
  };

  // Calculate Quiz Score
  const currentQuiz = SAMPLE_QUIZZES[quizSubject] || SAMPLE_QUIZZES['python'];
  const calculateScore = () => {
    let score = 0;
    currentQuiz.forEach((q, idx) => {
      if (userAnswers[idx] === q.correctIndex) {
        score++;
      }
    });
    return score;
  };

  // Handle Generate Smart Notes
  const handleGenerateNotes = () => {
    setIsThinking(true);
    setTimeout(() => {
      setIsThinking(false);
      setGeneratedNotes(
        `📚 Smart Study Sheet: ${notesTopic}\n\n1. Core Concepts:\n- Key Term 1: Primary definition and standard mathematical notation.\n- Key Term 2: Operational behavior and runtime characteristics.\n\n2. Common Exam Formulas / Rules:\n- Complexity: O(n log n)\n- Invariant rule: Must maintain balanced tree properties.\n\n3. Memory Tip:\n"Remember that left nodes are strictly smaller than root nodes."`
      );
    }, 500);
  };

  // Handle Generate Recommendations
  const handleGenerateRecommendation = () => {
    setIsThinking(true);
    setTimeout(() => {
      setIsThinking(false);
      setRecommendationPlan([
        'Daily Target: 30 minutes of Python & Data Structures practice.',
        'Review Session: Focus on weak areas identified in recent quizzes.',
        'Document Study: Upload PDF slides for automated chapter summaries.',
        'Final Revision: Practice 5 AI-generated exam questions on weekends.',
      ]);
    }, 500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-900/70 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl w-full max-w-4xl max-h-[90vh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden">
        
        {/* Modal Header */}
        <div className="p-4 sm:p-5 bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-xs">
              <Sparkles className="w-5 h-5 text-amber-300" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-bold">StudyAI Interactive Studio</h2>
              <p className="text-[11px] text-blue-200">Test AI-powered study tools with live sample data</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Workspace Navigation Tabs */}
        <div className="bg-slate-100 p-2 flex overflow-x-auto gap-1 border-b border-slate-200 shrink-0 text-xs font-semibold">
          <button
            onClick={() => setActiveTab('doubt')}
            className={`px-3 py-2 rounded-lg flex items-center gap-1.5 shrink-0 transition-colors cursor-pointer ${
              activeTab === 'doubt' ? 'bg-white text-blue-600 shadow-2xs font-bold' : 'text-slate-600 hover:bg-slate-200'
            }`}
          >
            <MessageSquareText className="w-4 h-4" />
            <span>AI Doubt Solver</span>
          </button>

          <button
            onClick={() => setActiveTab('pdf')}
            className={`px-3 py-2 rounded-lg flex items-center gap-1.5 shrink-0 transition-colors cursor-pointer ${
              activeTab === 'pdf' ? 'bg-white text-blue-600 shadow-2xs font-bold' : 'text-slate-600 hover:bg-slate-200'
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>PDF Q&A</span>
          </button>

          <button
            onClick={() => setActiveTab('quiz')}
            className={`px-3 py-2 rounded-lg flex items-center gap-1.5 shrink-0 transition-colors cursor-pointer ${
              activeTab === 'quiz' ? 'bg-white text-blue-600 shadow-2xs font-bold' : 'text-slate-600 hover:bg-slate-200'
            }`}
          >
            <HelpCircle className="w-4 h-4" />
            <span>AI Quiz Generator</span>
          </button>

          <button
            onClick={() => setActiveTab('notes')}
            className={`px-3 py-2 rounded-lg flex items-center gap-1.5 shrink-0 transition-colors cursor-pointer ${
              activeTab === 'notes' ? 'bg-white text-blue-600 shadow-2xs font-bold' : 'text-slate-600 hover:bg-slate-200'
            }`}
          >
            <BookOpenCheck className="w-4 h-4" />
            <span>Smart Notes</span>
          </button>

          <button
            onClick={() => setActiveTab('progress')}
            className={`px-3 py-2 rounded-lg flex items-center gap-1.5 shrink-0 transition-colors cursor-pointer ${
              activeTab === 'progress' ? 'bg-white text-blue-600 shadow-2xs font-bold' : 'text-slate-600 hover:bg-slate-200'
            }`}
          >
            <TrendingUp className="w-4 h-4" />
            <span>Progress Tracker</span>
          </button>

          <button
            onClick={() => setActiveTab('recommendation')}
            className={`px-3 py-2 rounded-lg flex items-center gap-1.5 shrink-0 transition-colors cursor-pointer ${
              activeTab === 'recommendation' ? 'bg-white text-blue-600 shadow-2xs font-bold' : 'text-slate-600 hover:bg-slate-200'
            }`}
          >
            <BrainCircuit className="w-4 h-4" />
            <span>Study Plan</span>
          </button>
        </div>

        {/* Modal Body Content */}
        <div className="p-4 sm:p-6 overflow-y-auto flex-1 text-slate-800">
          
          {/* TAB 1: AI DOUBT SOLVER */}
          {activeTab === 'doubt' && (
            <div className="space-y-5">
              <div className="bg-blue-50/70 p-4 rounded-xl border border-blue-100 flex items-center justify-between text-xs text-blue-900">
                <p>
                  <strong>Ask any academic query</strong> (e.g., Python, ML algorithms, Calculus rules). StudyAI breaks down answers step-by-step.
                </p>
              </div>

              {/* Subject Selector */}
              <div className="flex items-center gap-2 text-xs">
                <span className="font-semibold text-slate-600">Select Subject:</span>
                <select
                  value={selectedTopic}
                  onChange={(e) => setSelectedTopic(e.target.value)}
                  className="px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-medium focus:ring-2 focus:ring-blue-100 outline-hidden"
                >
                  <option value="General Academic">General Academic</option>
                  <option value="Python">Python</option>
                  <option value="Machine Learning">Machine Learning</option>
                  <option value="Computer Networks">Computer Networks</option>
                  <option value="Database Management">Database Management</option>
                  <option value="Mathematics">Mathematics</option>
                </select>
              </div>

              {/* Question Input Form */}
              <form onSubmit={handleSolveDoubt} className="flex gap-2">
                <input
                  type="text"
                  value={questionInput}
                  onChange={(e) => setQuestionInput(e.target.value)}
                  placeholder="Type your academic doubt here..."
                  className="flex-1 px-4 py-2.5 rounded-xl border border-slate-300 focus:border-blue-600 focus:ring-2 focus:ring-blue-100 text-xs sm:text-sm outline-hidden"
                />
                <button
                  type="submit"
                  disabled={isThinking}
                  className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs sm:text-sm flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                >
                  {isThinking ? (
                    <RefreshCw className="w-4 h-4 animate-spin" />
                  ) : (
                    <>
                      <span>Ask AI</span>
                      <Send className="w-3.5 h-3.5" />
                    </>
                  )}
                </button>
              </form>

              {/* Sample Doubts Quick Buttons */}
              <div className="space-y-1.5">
                <p className="text-[11px] font-semibold text-slate-500">Click a sample question to test:</p>
                <div className="flex flex-wrap gap-2">
                  {SAMPLE_DOUBTS.map((sd, i) => (
                    <button
                      key={i}
                      onClick={() => {
                        setQuestionInput(sd.question);
                        handleSolveDoubt(undefined, sd.question);
                      }}
                      className="text-[11px] bg-slate-100 hover:bg-blue-50 hover:text-blue-700 border border-slate-200 px-3 py-1.5 rounded-lg text-slate-700 font-medium transition-colors cursor-pointer"
                    >
                      "{sd.question}"
                    </button>
                  ))}
                </div>
              </div>

              {/* Response Box */}
              {isThinking && (
                <div className="p-6 bg-slate-50 rounded-xl border border-slate-200 text-center text-slate-600 text-xs space-y-2">
                  <Sparkles className="w-6 h-6 text-blue-600 animate-spin mx-auto" />
                  <p className="font-semibold">StudyAI is processing your question & synthesizing step-by-step logic...</p>
                </div>
              )}

              {doubtResponse && !isThinking && (
                <div className="p-5 bg-slate-900 text-slate-100 rounded-xl border border-slate-800 shadow-lg space-y-3">
                  <div className="flex items-center justify-between pb-2 border-b border-slate-800 text-xs text-blue-400 font-semibold">
                    <span className="flex items-center gap-1.5">
                      <Sparkles className="w-4 h-4 text-amber-300" /> StudyAI Explanation
                    </span>
                    <span className="text-[10px] bg-blue-900/60 text-blue-200 px-2 py-0.5 rounded-md">
                      Verified Answer
                    </span>
                  </div>
                  <pre className="whitespace-pre-line text-xs font-sans leading-relaxed text-slate-200">
                    {doubtResponse}
                  </pre>
                </div>
              )}
            </div>
          )}

          {/* TAB 2: PDF Q&A */}
          {activeTab === 'pdf' && (
            <div className="space-y-5">
              <div className="bg-indigo-50/70 p-4 rounded-xl border border-indigo-100 text-xs text-indigo-900">
                <p>
                  <strong>Upload lecture slides or textbook PDFs</strong> to receive automated summaries and ask specific questions about your course material.
                </p>
              </div>

              {/* Upload Drop Zone */}
              <div className="border-2 border-dashed border-slate-300 hover:border-blue-500 rounded-2xl p-6 text-center bg-slate-50 hover:bg-blue-50/30 transition-all cursor-pointer relative">
                <input
                  type="file"
                  accept=".pdf,.txt,.docx"
                  onChange={handleFileUpload}
                  className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                />
                <Upload className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                <p className="text-xs font-bold text-slate-800">
                  {uploadedFileName ? `Loaded: ${uploadedFileName}` : 'Click to select or drag a sample Study PDF'}
                </p>
                <p className="text-[11px] text-slate-500 mt-1">Supports PDF, TXT, DOCX formats</p>
              </div>

              {/* Quick Sample File Trigger */}
              {!uploadedFileName && (
                <div className="text-center">
                  <button
                    onClick={() => {
                      setUploadedFileName('Lecture_Notes_Data_Structures.pdf');
                      setPdfSummary(
                        `Document Analysis for "Lecture_Notes_Data_Structures.pdf":\n\n1. Key Concepts:\n• Array vs Linked List memory layout.\n• Stack LIFO & Queue FIFO operations.\n• Binary Search Trees & AVL rotations.\n\n2. Key Formulas:\n• Binary Search Time Complexity: O(log n)\n• Hash Table Average Search: O(1)\n\n3. Practice Challenge:\n"Compare memory overhead of arrays vs singly linked lists."`
                      );
                    }}
                    className="text-xs font-semibold text-blue-600 hover:underline cursor-pointer"
                  >
                    Or load sample document: "Lecture_Notes_Data_Structures.pdf"
                  </button>
                </div>
              )}

              {/* Display Extracted Summary */}
              {pdfSummary && (
                <div className="p-5 bg-white rounded-xl border border-slate-200 shadow-sm space-y-3">
                  <div className="flex items-center justify-between pb-2 border-b border-slate-100 text-xs text-slate-800 font-bold">
                    <span className="flex items-center gap-1.5 text-blue-600">
                      <FileText className="w-4 h-4" /> AI Document Summary
                    </span>
                    <span className="text-[10px] text-emerald-600 font-semibold bg-emerald-50 px-2 py-0.5 rounded-full">
                      Extraction Complete
                    </span>
                  </div>
                  <pre className="whitespace-pre-line text-xs font-sans leading-relaxed text-slate-700">
                    {pdfSummary}
                  </pre>
                </div>
              )}
            </div>
          )}

          {/* TAB 3: AI QUIZ GENERATOR */}
          {activeTab === 'quiz' && (
            <div className="space-y-5">
              <div className="flex items-center justify-between flex-wrap gap-2 pb-3 border-b border-slate-200">
                <div>
                  <h3 className="text-sm font-bold text-slate-900">Practice Quiz Studio</h3>
                  <p className="text-xs text-slate-500">Test your mastery with instant answer explanations</p>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-xs font-medium text-slate-600">Subject:</span>
                  <select
                    value={quizSubject}
                    onChange={(e) => {
                      setQuizSubject(e.target.value);
                      handleResetQuiz();
                    }}
                    className="px-3 py-1 rounded-lg border border-slate-300 text-xs font-semibold"
                  >
                    <option value="python">Python</option>
                    <option value="ai">Artificial Intelligence</option>
                    <option value="dbms">Database Management</option>
                  </select>
                </div>
              </div>

              {/* Quiz Questions List */}
              <div className="space-y-4">
                {currentQuiz.map((q, qIdx) => (
                  <div key={qIdx} className="p-4 rounded-xl border border-slate-200 bg-slate-50/50 space-y-3">
                    <p className="text-xs sm:text-sm font-bold text-slate-900">
                      Q{qIdx + 1}. {q.question}
                    </p>

                    <div className="space-y-1.5">
                      {q.options.map((opt, optIdx) => {
                        const isSelected = userAnswers[qIdx] === optIdx;
                        const isCorrect = q.correctIndex === optIdx;

                        let btnStyle = 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100';
                        if (quizSubmitted) {
                          if (isCorrect) btnStyle = 'bg-emerald-50 border-emerald-300 text-emerald-800 font-bold';
                          else if (isSelected) btnStyle = 'bg-rose-50 border-rose-300 text-rose-800 font-semibold';
                        } else if (isSelected) {
                          btnStyle = 'bg-blue-50 border-blue-500 text-blue-800 font-bold';
                        }

                        return (
                          <button
                            key={optIdx}
                            disabled={quizSubmitted}
                            onClick={() => setUserAnswers({ ...userAnswers, [qIdx]: optIdx })}
                            className={`w-full text-left px-3.5 py-2 rounded-lg border text-xs transition-all cursor-pointer flex items-center justify-between ${btnStyle}`}
                          >
                            <span>{opt}</span>
                            {quizSubmitted && isCorrect && <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />}
                            {quizSubmitted && isSelected && !isCorrect && <XCircle className="w-4 h-4 text-rose-600 shrink-0" />}
                          </button>
                        );
                      })}
                    </div>

                    {/* Show explanation after submission */}
                    {quizSubmitted && (
                      <div className="mt-2 p-2.5 rounded-lg bg-blue-50 border border-blue-100 text-[11px] text-blue-900">
                        <strong>Explanation:</strong> {q.explanation}
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Quiz Actions */}
              <div className="pt-2 flex items-center justify-between">
                {quizSubmitted ? (
                  <div className="flex items-center justify-between w-full p-3 rounded-xl bg-slate-900 text-white text-xs">
                    <span className="font-bold flex items-center gap-1.5">
                      <Award className="w-4 h-4 text-amber-400" /> Score: {calculateScore()} / {currentQuiz.length}
                    </span>
                    <button
                      onClick={handleResetQuiz}
                      className="px-3 py-1 bg-white/20 hover:bg-white/30 text-white rounded-md font-semibold cursor-pointer"
                    >
                      Retake Quiz
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={handleQuizSubmit}
                    disabled={Object.keys(userAnswers).length < currentQuiz.length}
                    className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs sm:text-sm rounded-xl transition-all cursor-pointer disabled:opacity-50"
                  >
                    Submit Quiz Answers ({Object.keys(userAnswers).length}/{currentQuiz.length})
                  </button>
                )}
              </div>
            </div>
          )}

          {/* TAB 4: SMART NOTES */}
          {activeTab === 'notes' && (
            <div className="space-y-5">
              <div className="bg-purple-50/70 p-4 rounded-xl border border-purple-100 text-xs text-purple-900">
                <p>
                  <strong>Smart Notes Generator:</strong> Select a topic to create concise revision flashcards with definitions, formulas, and key points.
                </p>
              </div>

              <div className="flex gap-2">
                <input
                  type="text"
                  value={notesTopic}
                  onChange={(e) => setNotesTopic(e.target.value)}
                  placeholder="Enter topic (e.g., Object Oriented Programming in Python)"
                  className="flex-1 px-4 py-2.5 rounded-xl border border-slate-300 text-xs sm:text-sm outline-hidden"
                />
                <button
                  onClick={handleGenerateNotes}
                  disabled={isThinking}
                  className="px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-semibold text-xs sm:text-sm cursor-pointer"
                >
                  Generate Notes
                </button>
              </div>

              {generatedNotes && (
                <div className="p-5 bg-slate-900 text-white rounded-xl border border-slate-800 space-y-3">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-2 text-xs font-bold text-purple-300">
                    <span>Generated Study Sheet</span>
                    <span>Ready for Exam Prep</span>
                  </div>
                  <pre className="whitespace-pre-line text-xs font-sans leading-relaxed text-slate-200">
                    {generatedNotes}
                  </pre>
                </div>
              )}
            </div>
          )}

          {/* TAB 5: PROGRESS TRACKING */}
          {activeTab === 'progress' && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
                <div className="p-4 bg-blue-50 border border-blue-100 rounded-xl">
                  <Flame className="w-5 h-5 text-amber-500 mx-auto mb-1" />
                  <p className="text-xl font-black text-slate-900">7 Days</p>
                  <p className="text-[11px] text-slate-500 font-medium">Study Streak</p>
                </div>

                <div className="p-4 bg-purple-50 border border-purple-100 rounded-xl">
                  <Calendar className="w-5 h-5 text-purple-600 mx-auto mb-1" />
                  <p className="text-xl font-black text-slate-900">18.5 hrs</p>
                  <p className="text-[11px] text-slate-500 font-medium">Total Study Time</p>
                </div>

                <div className="p-4 bg-emerald-50 border border-emerald-100 rounded-xl">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 mx-auto mb-1" />
                  <p className="text-xl font-black text-slate-900">24 / 30</p>
                  <p className="text-[11px] text-slate-500 font-medium">Quizzes Completed</p>
                </div>

                <div className="p-4 bg-amber-50 border border-amber-100 rounded-xl">
                  <Award className="w-5 h-5 text-amber-600 mx-auto mb-1" />
                  <p className="text-xl font-black text-slate-900">92%</p>
                  <p className="text-[11px] text-slate-500 font-medium">Avg Quiz Accuracy</p>
                </div>
              </div>

              {/* Subject Mastery Progress Bars */}
              <div className="bg-slate-50 p-5 rounded-xl border border-slate-200 space-y-3">
                <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">Subject Mastery Breakdown</h4>
                
                <div className="space-y-2.5 text-xs">
                  <div>
                    <div className="flex justify-between font-semibold mb-1">
                      <span>Python & Data Structures</span>
                      <span className="text-blue-600">88%</span>
                    </div>
                    <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                      <div className="h-full bg-blue-600 rounded-full w-[88%]" />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between font-semibold mb-1">
                      <span>Machine Learning</span>
                      <span className="text-purple-600">74%</span>
                    </div>
                    <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                      <div className="h-full bg-purple-600 rounded-full w-[74%]" />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between font-semibold mb-1">
                      <span>Database Management Systems</span>
                      <span className="text-emerald-600">95%</span>
                    </div>
                    <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                      <div className="h-full bg-emerald-600 rounded-full w-[95%]" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 6: PERSONALIZED RECOMMENDATION */}
          {activeTab === 'recommendation' && (
            <div className="space-y-5">
              <div className="bg-blue-50/70 p-4 rounded-xl border border-blue-100 text-xs text-blue-900">
                <p>
                  <strong>Personalized Learning Roadmap:</strong> Enter your target course goals to generate an adaptive weekly study schedule.
                </p>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-700">Your Current Academic Goal:</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={studentGoal}
                    onChange={(e) => setStudentGoal(e.target.value)}
                    className="flex-1 px-4 py-2.5 rounded-xl border border-slate-300 text-xs sm:text-sm outline-hidden"
                  />
                  <button
                    onClick={handleGenerateRecommendation}
                    className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs sm:text-sm cursor-pointer"
                  >
                    Build Plan
                  </button>
                </div>
              </div>

              {recommendationPlan && (
                <div className="p-5 bg-white rounded-xl border border-slate-200 shadow-sm space-y-3">
                  <h4 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                    <BrainCircuit className="w-4 h-4 text-blue-600" /> Customized Study Recommendations
                  </h4>
                  <div className="space-y-2">
                    {recommendationPlan.map((step, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-xs text-slate-700 p-2.5 bg-slate-50 rounded-lg">
                        <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{step}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex justify-end shrink-0">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 transition-colors cursor-pointer"
          >
            Close Studio
          </button>
        </div>

      </div>
    </div>
  );
};
