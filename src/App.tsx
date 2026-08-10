import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Features } from './components/Features';
import { HowItWorks } from './components/HowItWorks';
import { Subjects } from './components/Subjects';
import { StudentBenefits } from './components/StudentBenefits';
import { DemoStatistics } from './components/DemoStatistics';
import { Testimonials } from './components/Testimonials';
import { CallToAction } from './components/CallToAction';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { DemoPlaygroundModal } from './components/DemoPlaygroundModal';

export default function App() {
  const [demoModalOpen, setDemoModalOpen] = useState(false);
  const [activeDemoTab, setActiveDemoTab] = useState('doubt');
  const [selectedSubject, setSelectedSubject] = useState<string | undefined>(undefined);

  const handleOpenDemo = (type: string = 'doubt', subject?: string) => {
    setActiveDemoTab(type);
    if (subject) {
      setSelectedSubject(subject);
    }
    setDemoModalOpen(true);
  };

  const handleExploreFeatures = () => {
    const el = document.querySelector('#features');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectSubject = (subjectName: string) => {
    handleOpenDemo('doubt', subjectName);
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800 antialiased selection:bg-blue-500 selection:text-white">
      {/* 1. NAVIGATION BAR */}
      <Navbar onOpenDemo={() => handleOpenDemo('doubt')} />

      <main>
        {/* 2. HERO SECTION */}
        <Hero
          onStartLearning={() => handleOpenDemo('doubt')}
          onExploreFeatures={handleExploreFeatures}
        />

        {/* 3. ABOUT STUDYAI */}
        <About />

        {/* 4. AI FEATURES */}
        <Features onOpenDemo={(demoType) => handleOpenDemo(demoType)} />

        {/* 5. HOW IT WORKS */}
        <HowItWorks onStartLearning={() => handleOpenDemo('doubt')} />

        {/* 6. SUBJECTS */}
        <Subjects onSelectSubject={handleSelectSubject} />

        {/* 7. STUDENT BENEFITS */}
        <StudentBenefits />

        {/* 8. DEMO STATISTICS */}
        <DemoStatistics />

        {/* 9. TESTIMONIALS */}
        <Testimonials />

        {/* 10. CALL TO ACTION */}
        <CallToAction onStartLearning={() => handleOpenDemo('doubt')} />

        {/* 11. CONTACT */}
        <Contact />
      </main>

      {/* 12. FOOTER */}
      <Footer />

      {/* INTERACTIVE STUDY STUDIO PLAYGROUND MODAL */}
      <DemoPlaygroundModal
        isOpen={demoModalOpen}
        onClose={() => setDemoModalOpen(false)}
        initialTab={activeDemoTab}
        initialSubject={selectedSubject}
      />
    </div>
  );
}
