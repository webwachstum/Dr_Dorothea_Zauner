import React, { useState, useEffect } from 'react';
import { Cookie } from 'lucide-react';

const CookieBanner: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('cookie-consent');
    if (!consent) {
      setIsVisible(true);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('cookie-consent', 'accepted');
    setIsVisible(false);
  };

  const handleDecline = () => {
    localStorage.setItem('cookie-consent', 'declined');
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-stone-200 shadow-2xl z-50 p-4 md:p-6 animate-fade-in-up">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-start gap-4">
          <div className="p-2 bg-primary-100 text-primary-700 rounded-full shrink-0">
            <Cookie size={24} />
          </div>
          <p className="text-sm text-stone-600 max-w-2xl">
            Wir nutzen Cookies, um Ihnen die bestmögliche Erfahrung auf unserer Website zu bieten. 
            Einige sind essenziell, während andere uns helfen, diese Website zu verbessern.
          </p>
        </div>
        <div className="flex gap-3 shrink-0 w-full md:w-auto">
          <button 
            onClick={handleDecline}
            className="flex-1 md:flex-none px-4 py-2 border border-stone-300 text-stone-600 rounded-lg hover:bg-stone-50 text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-stone-400"
          >
            Ablehnen
          </button>
          <button 
            onClick={handleAccept}
            className="flex-1 md:flex-none px-6 py-2 bg-primary-800 text-white rounded-lg hover:bg-primary-900 text-sm font-medium transition-colors shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
          >
            Akzeptieren
          </button>
        </div>
      </div>
    </div>
  );
};

export default CookieBanner;