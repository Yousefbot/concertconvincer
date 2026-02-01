
import React, { useState, useCallback, useEffect } from 'react';
import { DadPersonality, PitchData } from './types';
import { generatePitch } from './services/geminiService';
import { SlideFrame } from './components/SlideFrame';
import { BudgetVisualizer } from './components/BudgetVisualizer';

const App: React.FC = () => {
  const [step, setStep] = useState<'setup' | 'presenting'>('setup');
  const [currentSlide, setCurrentSlide] = useState(0);
  const [loading, setLoading] = useState(false);
  const [concertName, setConcertName] = useState('');
  const [personality, setPersonality] = useState<DadPersonality>(DadPersonality.LOGICAL);
  const [pitchData, setPitchData] = useState<PitchData | null>(null);
  const [evadeOffset, setEvadeOffset] = useState({ x: 0, y: 0 });

  const startPresentation = async () => {
    if (!concertName) {
      alert("Please enter the concert name!");
      return;
    }
    setLoading(true);
    try {
      const data = await generatePitch(personality, concertName, 100);
      setPitchData(data);
      setStep('presenting');
      setCurrentSlide(0);
      setEvadeOffset({ x: 0, y: 0 });
    } catch (error) {
      console.error(error);
      alert("Something went wrong. Let's try again.");
    } finally {
      setLoading(false);
    }
  };

  const nextSlide = () => {
    setCurrentSlide(prev => prev + 1);
    setEvadeOffset({ x: 0, y: 0 });
  };
  
  const prevSlide = () => {
    setCurrentSlide(prev => Math.max(0, prev - 1));
    setEvadeOffset({ x: 0, y: 0 });
  };

  const handleEvade = () => {
    // Generate a significantly larger random position offset to make it practically unclickable
    const randomX = (Math.random() > 0.5 ? 1 : -1) * (Math.random() * 400 + 200); 
    const randomY = (Math.random() > 0.5 ? 1 : -1) * (Math.random() * 250 + 100);
    setEvadeOffset({ x: randomX, y: randomY });
  };

  const totalSlides = 7;

  if (step === 'setup') {
    return (
      <div className="min-h-screen flex items-center justify-center p-6 bg-gradient-to-br from-emerald-50 to-teal-100">
        <div className="bg-white p-8 md:p-10 rounded-3xl shadow-xl max-w-lg w-full border border-white">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-black text-emerald-800 mb-2">ConcertConvincer</h1>
            <p className="text-gray-500">The ultimate pitch to get that "Yes" from Dad.</p>
            <p className="mt-4 text-xs font-bold text-emerald-600/60 uppercase tracking-widest">Created by Yousef Ahmed.</p>
          </div>

          <div className="space-y-6">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wide">Which Concert?</label>
              <input 
                type="text" 
                placeholder="e.g. Coldplay, MDLBeast, Post Malone"
                className="w-full px-4 py-3 rounded-xl border-2 border-emerald-50 focus:border-emerald-500 outline-none transition-all"
                value={concertName}
                onChange={(e) => setConcertName(e.target.value)}
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wide">Describe Dad's Vibe</label>
              <div className="grid grid-cols-2 gap-3">
                {Object.values(DadPersonality).map((p) => (
                  <button
                    key={p}
                    onClick={() => setPersonality(p)}
                    className={`px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                      personality === p 
                        ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-200 ring-2 ring-emerald-600 ring-offset-2' 
                        : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                    }`}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-4">
              <button 
                disabled={loading}
                onClick={startPresentation}
                className="w-full py-4 bg-emerald-600 text-white rounded-2xl font-bold text-lg hover:bg-emerald-700 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {loading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Generating Pitch...
                  </>
                ) : 'Generate Persuasion Deck'}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col p-4 md:p-10">
      <div className="max-w-4xl mx-auto w-full mb-6 flex items-center justify-between">
        <button 
          onClick={() => setStep('setup')}
          className="px-4 py-2 text-emerald-600 font-semibold hover:bg-emerald-50 rounded-lg transition-colors"
        >
          ← Restart
        </button>
        <div className="flex gap-1">
          {Array.from({ length: totalSlides }).map((_, i) => (
            <div 
              key={i} 
              className={`h-1.5 w-12 rounded-full transition-all duration-500 ${i <= currentSlide ? 'bg-emerald-600' : 'bg-gray-200'}`}
            />
          ))}
        </div>
        <span className="text-sm font-bold text-gray-400">Slide {currentSlide + 1} of {totalSlides}</span>
      </div>

      <div className="flex-1 flex items-center justify-center">
        {/* Slide 1: Introduction */}
        <SlideFrame title="Proposal: Cultural Enrichment" icon="🎸" isActive={currentSlide === 0}>
          <div className="space-y-4">
            <p className="text-2xl font-medium text-gray-800 italic">"{pitchData?.openingStatement}"</p>
            <div className="p-4 bg-emerald-50 border-l-4 border-emerald-500 rounded-r-lg">
              <p className="text-emerald-800 text-sm font-bold uppercase mb-1">Objective:</p>
              <p className="text-emerald-900">Attend the {concertName} concert. Cost: 100 SAR.</p>
            </div>
          </div>
        </SlideFrame>

        {/* Slide 2: The Core Arguments */}
        <SlideFrame title="Why This Matters" icon="🧠" isActive={currentSlide === 1}>
          <ul className="space-y-6">
            {pitchData?.keyArguments.map((arg, i) => (
              <li key={i} className="flex items-start gap-4">
                <span className="flex-shrink-0 w-8 h-8 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center font-bold">{i + 1}</span>
                <span className="text-xl">{arg}</span>
              </li>
            ))}
          </ul>
        </SlideFrame>

        {/* Slide 3: Budget Breakdown */}
        <SlideFrame title="The Financial Logic" icon="💰" isActive={currentSlide === 2}>
          <div className="space-y-6">
            <p className="text-center text-gray-600">The investment is only <strong>100 Riyals</strong>. Here's how that compares to everyday expenses:</p>
            <BudgetVisualizer />
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-gray-50 rounded-xl text-center border border-gray-100">
                <p className="text-sm text-gray-500">Value per Hour</p>
                <p className="text-2xl font-bold text-gray-800">~25 SAR</p>
              </div>
              <div className="p-4 bg-gray-50 rounded-xl text-center border border-gray-100">
                <p className="text-sm text-gray-500">Opportunity Cost</p>
                <p className="text-2xl font-bold text-gray-800">Low</p>
              </div>
            </div>
          </div>
        </SlideFrame>

        {/* Slide 4: Addressing Concerns */}
        <SlideFrame title="I've Thought About Your Concerns" icon="🛡️" isActive={currentSlide === 3}>
          <div className="space-y-8">
            {pitchData?.counterArgs.map((item, i) => (
              <div key={i} className="space-y-2 group">
                <p className="text-sm font-bold text-gray-400 uppercase tracking-widest flex items-center gap-2">
                  <span className="w-2 h-2 bg-red-400 rounded-full"></span> Potential Concern: {item.concern}
                </p>
                <p className="text-xl font-semibold text-gray-800 pl-4 border-l-2 border-emerald-500 group-hover:bg-emerald-50 transition-colors p-2 rounded-r-lg">
                  {item.rebuttal}
                </p>
              </div>
            ))}
          </div>
        </SlideFrame>

        {/* Slide 5: The Deal / Commitment */}
        <SlideFrame title="My Commitment to You" icon="🤝" isActive={currentSlide === 4}>
          <div className="space-y-6">
            <p className="text-xl mb-6">In exchange for this 100 SAR investment, I am prepared to commit to the following:</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-6 bg-white border-2 border-emerald-100 rounded-2xl hover:border-emerald-500 transition-all cursor-default shadow-sm hover:shadow-md">
                <div className="text-3xl mb-2">📚</div>
                <h4 className="font-bold text-emerald-900 mb-1">Academic Focus</h4>
                <p className="text-sm text-gray-600">Complete all upcoming assignments 2 days early.</p>
              </div>
              <div className="p-6 bg-white border-2 border-emerald-100 rounded-2xl hover:border-emerald-500 transition-all cursor-default shadow-sm hover:shadow-md">
                <div className="text-3xl mb-2">🧹</div>
                <h4 className="font-bold text-emerald-900 mb-1">Household Help</h4>
                <p className="text-sm text-gray-600">Extra chores for the next 2 weekends without being asked.</p>
              </div>
              <div className="p-6 bg-white border-2 border-emerald-100 rounded-2xl hover:border-emerald-500 transition-all cursor-default shadow-sm hover:shadow-md">
                <div className="text-3xl mb-2">📍</div>
                <h4 className="font-bold text-emerald-900 mb-1">Constant Safety</h4>
                <p className="text-sm text-gray-600">Live location sharing and hourly check-ins.</p>
              </div>
              <div className="p-6 bg-white border-2 border-emerald-100 rounded-2xl hover:border-emerald-500 transition-all cursor-default shadow-sm hover:shadow-md">
                <div className="text-3xl mb-2">💰</div>
                <h4 className="font-bold text-emerald-900 mb-1">Budget Saving</h4>
                <p className="text-sm text-gray-600">I will save the next 100 SAR from my allowance.</p>
              </div>
            </div>
          </div>
        </SlideFrame>

        {/* Slide 6: Closing / Conclusion */}
        <SlideFrame title="Final Conclusion" icon="🌟" isActive={currentSlide === 5}>
          <div className="text-center space-y-8 relative">
            <p className="text-3xl font-bold text-gray-800 leading-tight">
              "{pitchData?.closingDeal}"
            </p>
            <div className="pt-8 min-h-[120px] flex flex-col items-center">
              <p className="text-sm font-bold text-emerald-600 uppercase mb-4">Ready to sign?</p>
              <div className="flex justify-center gap-6 relative w-full">
                <button 
                  onClick={nextSlide}
                  className="px-10 py-4 bg-emerald-600 text-white rounded-full font-bold text-xl hover:scale-105 transition-transform shadow-lg z-10"
                >
                  YES, LET'S GO!
                </button>
                <button 
                  onMouseEnter={handleEvade}
                  onClick={handleEvade}
                  style={{ 
                    transform: `translate(${evadeOffset.x}px, ${evadeOffset.y}px)`,
                    transition: 'transform 0.1s ease-out' 
                  }}
                  className="px-10 py-4 bg-gray-200 text-gray-700 rounded-full font-bold text-xl hover:bg-gray-300 transition-colors cursor-pointer select-none"
                >
                  NOT YET...
                </button>
              </div>
            </div>
          </div>
        </SlideFrame>

        {/* Slide 7: Thank You Slide */}
        <SlideFrame title="Success!" icon="❤️" isActive={currentSlide === 6}>
          <div className="flex flex-col items-center justify-center space-y-8 animate-bounce">
            <h3 className="text-5xl md:text-6xl font-black text-emerald-600 text-center uppercase tracking-tight">
              THANK YOU SO MUCH BABA
            </h3>
            <div className="text-9xl">❤️</div>
            <p className="text-gray-500 font-medium">I won't let you down!</p>
          </div>
        </SlideFrame>
      </div>

      <div className="max-w-4xl mx-auto w-full mt-10 flex justify-between">
        <button 
          disabled={currentSlide === 0}
          onClick={prevSlide}
          className="px-8 py-3 bg-white border-2 border-gray-200 rounded-xl font-bold text-gray-600 hover:bg-gray-50 transition-all disabled:opacity-30"
        >
          Previous
        </button>
        <button 
          disabled={currentSlide >= totalSlides - 1}
          onClick={nextSlide}
          className="px-8 py-3 bg-emerald-600 text-white rounded-xl font-bold hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-100 disabled:opacity-30"
        >
          {currentSlide === 5 ? 'Agree & Close' : currentSlide >= 6 ? 'Finished' : 'Next Slide'}
        </button>
      </div>
    </div>
  );
};

export default App;
