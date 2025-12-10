import React, { useState, useEffect } from 'react';
import { AppState, AnalysisResult, LocationData, Language } from './types';
import CameraView from './components/CameraView';
import ResultsView from './components/ResultsView';
import { analyzeImage } from './services/geminiService';
import { TRANSLATIONS } from './constants';
import { Scan, Sparkles, AlertCircle, Globe } from 'lucide-react';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.HOME);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [location, setLocation] = useState<LocationData | undefined>(undefined);
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [language, setLanguage] = useState<Language>('es');

  // Get current translations based on language
  const t = TRANSLATIONS[language];

  useEffect(() => {
    // Attempt to get location on mount for better results later
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocation({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude
          });
        },
        (err) => console.log('Location access denied or error:', err)
      );
    }
  }, []);

  const handleCapture = async (base64Image: string) => {
    setAppState(AppState.ANALYZING);
    try {
      const result = await analyzeImage(base64Image, location, language);
      setAnalysisResult(result);
      setAppState(AppState.RESULT);
    } catch (error) {
      console.error(error);
      setErrorMsg(t.analysisError);
      setAppState(AppState.ERROR);
    }
  };

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'es' ? 'en' : 'es');
  };

  const renderContent = () => {
    switch (appState) {
      case AppState.HOME:
        return (
          <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-emerald-50 flex flex-col items-center justify-center p-6 relative overflow-hidden">
            
            {/* Background Decorations */}
            <div className="absolute top-[-10%] right-[-10%] w-64 h-64 bg-green-200/30 rounded-full blur-3xl"></div>
            <div className="absolute bottom-[-10%] left-[-10%] w-80 h-80 bg-emerald-300/20 rounded-full blur-3xl"></div>
            
            {/* Language Switcher */}
            <button 
                onClick={toggleLanguage}
                className="absolute top-6 right-6 z-20 flex items-center gap-2 px-4 py-2 bg-white/60 backdrop-blur-md rounded-full shadow-sm text-slate-600 font-medium text-sm hover:bg-white transition"
            >
                <Globe size={16} />
                {language === 'es' ? 'ES' : 'EN'}
            </button>

            <div className="text-center z-10 space-y-2 mb-12">
              <div className="inline-flex items-center justify-center p-3 bg-white rounded-2xl shadow-sm mb-6">
                 <span className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-green-500">{t.appName}</span>
              </div>
              <h1 className="text-4xl font-extrabold text-slate-800 tracking-tight leading-tight">
                {t.heroTitle}<br/>
                <span className="text-emerald-600">{t.heroSubtitle}</span>
              </h1>
              <p className="text-slate-500 max-w-xs mx-auto text-lg">
                {t.heroDescription}
              </p>
            </div>

            <button 
              onClick={() => setAppState(AppState.CAMERA)}
              className="group relative flex items-center justify-center w-24 h-24 bg-slate-900 rounded-full shadow-2xl hover:scale-110 transition-all duration-300 active:scale-95"
            >
              <div className="absolute inset-0 rounded-full border-2 border-transparent group-hover:border-green-400/50 group-hover:animate-ping"></div>
              <Scan size={36} className="text-white" />
            </button>
            
            <p className="mt-6 text-sm font-medium text-slate-400 uppercase tracking-widest">{t.tapToScan}</p>
          </div>
        );

      case AppState.CAMERA:
        return (
          <CameraView 
            onCapture={handleCapture} 
            onClose={() => setAppState(AppState.HOME)}
            texts={t}
          />
        );

      case AppState.ANALYZING:
        return (
          <div className="min-h-screen bg-slate-900 flex flex-col items-center justify-center p-8 text-center relative overflow-hidden">
            {/* Pulse Animation */}
            <div className="absolute w-full h-full">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 bg-emerald-500/20 rounded-full animate-pulse blur-xl"></div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-60 h-60 bg-green-500/10 rounded-full animate-ping blur-2xl animation-delay-500"></div>
            </div>

            <div className="z-10 bg-white/10 backdrop-blur-lg p-6 rounded-3xl border border-white/10 shadow-2xl">
              <Sparkles className="w-12 h-12 text-emerald-400 mx-auto mb-4 animate-spin-slow" />
              <h2 className="text-2xl font-bold text-white mb-2">{t.analyzingTitle}</h2>
              <p className="text-slate-300 text-sm whitespace-pre-line">{t.analyzingDesc}</p>
            </div>
          </div>
        );

      case AppState.RESULT:
        return analysisResult ? (
          <ResultsView 
            result={analysisResult} 
            onReset={() => setAppState(AppState.HOME)}
            texts={t}
          />
        ) : null;

      case AppState.ERROR:
        return (
          <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-red-50 text-center">
            <AlertCircle className="w-16 h-16 text-red-500 mb-4" />
            <h2 className="text-2xl font-bold text-slate-800 mb-2">{t.errorTitle}</h2>
            <p className="text-slate-600 mb-8">{errorMsg}</p>
            <button 
              onClick={() => setAppState(AppState.HOME)}
              className="px-8 py-3 bg-slate-900 text-white rounded-full font-bold shadow-lg"
            >
              {t.retry}
            </button>
          </div>
        );
      
      default:
        return null;
    }
  };

  return (
    <div className="antialiased text-slate-900">
      {renderContent()}
    </div>
  );
};

export default App;
