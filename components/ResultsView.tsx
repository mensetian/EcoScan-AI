import React from 'react';
import ReactMarkdown from 'react-markdown';
import { AnalysisResult } from '../types';
import { ArrowLeft, MapPin, Recycle, Leaf, ExternalLink } from 'lucide-react';

interface ResultsViewProps {
  result: AnalysisResult;
  onReset: () => void;
  texts: any;
}

const ResultsView: React.FC<ResultsViewProps> = ({ result, onReset, texts }) => {
  
  // Helper to extract links from grounding chunks
  const getGroundingLinks = () => {
    if (!result.groundingChunks) return [];
    
    const links: { title: string; url: string; source: 'map' | 'web' }[] = [];
    
    result.groundingChunks.forEach((chunk: any) => {
      if (chunk.web?.uri) {
        links.push({ title: chunk.web.title || texts.genericWebTitle, url: chunk.web.uri, source: 'web' });
      }
      if (chunk.maps?.uri) {
         links.push({ title: chunk.maps.title || texts.genericMapTitle, url: chunk.maps.uri, source: 'map' });
      }
    });
    
    // Remove duplicates
    return links.filter((v,i,a)=>a.findIndex(v2=>(v2.url===v.url))===i);
  };

  const links = getGroundingLinks();

  return (
    <div className="min-h-screen bg-green-50 text-slate-800 pb-20">
      {/* Header Image */}
      <div className="relative h-64 w-full">
        <img 
          src={`data:image/jpeg;base64,${result.image}`} 
          alt="Scanned Item" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-green-50 to-transparent"></div>
        <button 
          onClick={onReset}
          className="absolute top-4 left-4 p-2 bg-white/80 backdrop-blur rounded-full shadow-sm hover:bg-white transition"
        >
          <ArrowLeft size={20} className="text-slate-700" />
        </button>
      </div>

      {/* Content Container */}
      <div className="px-6 -mt-10 relative z-10">
        
        {/* Main Analysis Card */}
        <div className="bg-white rounded-3xl shadow-xl p-6 mb-6 border border-green-100">
           <div className="prose prose-green prose-sm max-w-none">
             <ReactMarkdown 
                components={{
                    h1: ({node, ...props}) => <h1 className="text-2xl font-bold text-green-800 mb-2 capitalize" {...props} />,
                    h2: ({node, ...props}) => <h2 className="text-lg font-bold text-green-700 mt-6 mb-2 flex items-center gap-2 border-b border-green-100 pb-1" {...props} />,
                    p: ({node, ...props}) => <p className="text-slate-600 leading-relaxed mb-2" {...props} />,
                    strong: ({node, ...props}) => <strong className="font-semibold text-slate-800" {...props} />,
                    ul: ({node, ...props}) => <ul className="list-disc list-inside space-y-1 text-slate-600 mb-4" {...props} />,
                }}
             >
                {result.text}
             </ReactMarkdown>
           </div>
        </div>

        {/* Dynamic Location Links (Grounding) */}
        {links.length > 0 && (
          <div className="mb-6">
            <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-3 ml-1">{texts.resultLinksTitle}</h3>
            <div className="grid gap-3">
              {links.map((link, idx) => (
                <a 
                  key={idx} 
                  href={link.url} 
                  target="_blank" 
                  rel="noreferrer"
                  className="flex items-center p-4 bg-white rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition active:scale-[0.98]"
                >
                  <div className={`p-2 rounded-full mr-4 ${link.source === 'map' ? 'bg-blue-100 text-blue-600' : 'bg-green-100 text-green-600'}`}>
                    {link.source === 'map' ? <MapPin size={20} /> : <ExternalLink size={20} />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-slate-800 truncate">{link.title}</p>
                    <p className="text-xs text-slate-400 truncate">{link.source === 'map' ? texts.mapResult : texts.webResult}</p>
                  </div>
                </a>
              ))}
            </div>
          </div>
        )}

        {/* Call to Action Footer (Fake Ad / Tip) */}
        <div className="bg-emerald-800 rounded-2xl p-6 text-white shadow-lg mb-8">
            <div className="flex items-start gap-4">
                <div className="p-3 bg-white/20 rounded-full">
                    <Leaf size={24} />
                </div>
                <div>
                    <h4 className="font-bold text-lg mb-1">{texts.didYouKnow}</h4>
                    <p className="text-emerald-100 text-sm">
                        {texts.didYouKnowText}
                    </p>
                </div>
            </div>
        </div>
      </div>
      
      {/* Sticky Bottom Action */}
      <div className="fixed bottom-6 left-6 right-6 z-20">
        <button 
          onClick={onReset}
          className="w-full py-4 bg-slate-900 text-white font-bold rounded-2xl shadow-2xl hover:bg-slate-800 active:scale-95 transition flex items-center justify-center gap-2"
        >
          <Recycle size={20} />
          {texts.scanAnother}
        </button>
      </div>
    </div>
  );
};

export default ResultsView;
