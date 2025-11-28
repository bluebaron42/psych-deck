import React, { useState, Suspense } from 'react';
import { BookOpen, ArrowLeft } from 'lucide-react';

// 1. Auto-scan for ALL .jsx files in the lessons folder
const lessonModules = import.meta.glob('./lessons/*.jsx');

export default function App() {
  const [activeLesson, setActiveLesson] = useState(null);
  const [LessonComponent, setLessonComponent] = useState(null);

  // Check URL params for automated capture (e.g., ?lesson=bio-plasticity)
  React.useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const lessonParam = params.get('lesson');
    if (lessonParam) {
      loadLesson(`./lessons/${lessonParam}.jsx`);
    }
  }, []);

  const loadLesson = async (path) => {
    try {
      const mod = await lessonModules[path]();
      setLessonComponent(() => mod.default); // We assume the file default export is the App
      setActiveLesson(path);
    } catch (err) {
      console.error("Could not load lesson:", err);
    }
  };

  // --- VIEW 1: THE LESSON (Mounted Full Screen) ---
  if (LessonComponent) {
    return (
      <div className="relative w-full h-full">
        {/* Floating "Back to Lobby" Button (Hidden during capture) */}
        <button 
          onClick={() => { setLessonComponent(null); setActiveLesson(null); window.history.pushState({}, '', '/'); }}
          className="fixed top-4 left-4 z-[9999] p-2 bg-black/80 text-white rounded-full hover:bg-black transition-opacity opacity-20 hover:opacity-100 print:hidden"
          title="Back to Menu"
        >
          <ArrowLeft size={20} />
        </button>
        
        <Suspense fallback={<div>Loading Slide Deck...</div>}>
          <LessonComponent />
        </Suspense>
      </div>
    );
  }

  // --- VIEW 2: THE LOBBY (Menu) ---
  return (
    <div className="min-h-screen bg-slate-900 text-white p-10 font-sans">
      <header className="mb-12 text-center">
        <h1 className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500 mb-4">
          PsychDeck Lobby
        </h1>
        <p className="text-slate-400">Select a lesson to launch the deck</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {Object.keys(lessonModules).map((path) => {
          // Extract filename from path (e.g., "./lessons/Biopsychology.jsx" -> "Biopsychology")
          const name = path.split('/').pop().replace('.jsx', '').replace(/-/g, ' ');
          
          return (
            <button
              key={path}
              onClick={() => loadLesson(path)}
              className="group relative bg-slate-800 p-6 rounded-2xl border border-slate-700 hover:border-blue-500 hover:shadow-2xl hover:shadow-blue-500/20 transition-all duration-300 text-left"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-slate-700 rounded-lg group-hover:bg-blue-600 transition-colors">
                  <BookOpen size={24} />
                </div>
              </div>
              <h2 className="text-xl font-bold text-slate-100 group-hover:text-white capitalize">
                {name}
              </h2>
              <p className="text-slate-500 text-sm mt-2 font-mono">
                {path.split('/').pop()}
              </p>
            </button>
          );
        })}
      </div>
    </div>
  );
}