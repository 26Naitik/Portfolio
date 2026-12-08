import React, { Suspense, lazy } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Certificates from './components/Certificates';
import LeetCode from './components/LeetCode';
import LinkedInSection from './components/LinkedInSection';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CursorGlow from './components/CursorGlow';

const ChatBot = lazy(() => import('./components/ChatBot')); // 🔥 ADD THIS

function App() {
  return (
    <div className="bg-background min-h-screen">
      <CursorGlow />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Certificates />
        <LeetCode />
        <LinkedInSection />
        <Contact />
      </main>
      <Footer />

      {/* 🔥 CHATBOT ADDED */}
      <Suspense fallback={null}>
        <ChatBot />
      </Suspense>
    </div>
  );
}

export default App;