import React, { useState, useRef } from 'react';
import { Send, CheckCircle, AlertCircle } from 'lucide-react';
import { FormRequestType, FormData } from '../types';
import { REQUEST_TYPES } from '../constants';

const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    phone: '',
    requestType: FormRequestType.SONSTIGE,
    message: '',
    consent: false
  });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const formRef = useRef<HTMLDivElement>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.consent) return;

    setStatus('submitting');
    
    // Simulate API call
    setTimeout(() => {
      setStatus('success');
      setFormData({
        name: '',
        email: '',
        phone: '',
        requestType: FormRequestType.SONSTIGE,
        message: '',
        consent: false
      });
      // Scroll to top of form section to show success message
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 1500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({ ...prev, consent: e.target.checked }));
  };

  return (
    <div id="kontakt" className="scroll-mt-24" ref={formRef}>
      <div className="bg-white rounded-2xl shadow-xl border border-stone-100 overflow-hidden">
        <div className="bg-primary-800 p-6 md:p-8 text-white">
          <h3 className="text-2xl font-serif font-semibold mb-2">Kontakt & Online-Anfrage</h3>
          <p className="text-primary-100">Nutzen Sie unser Formular für Rezeptbestellungen, Überweisungen oder Terminwünsche.</p>
        </div>

        <div className="p-6 md:p-8">
          {status === 'success' && (
            <div className="mb-6 bg-green-50 border border-green-200 text-green-800 p-4 rounded-lg flex items-start gap-3 animate-fade-in">
              <CheckCircle className="shrink-0 mt-0.5" size={20} />
              <div>
                <p className="font-semibold">Anfrage erfolgreich gesendet!</p>
                <p className="text-sm mt-1">Vielen Dank. Wir werden uns schnellstmöglich bei Ihnen melden.</p>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-stone-700 mb-1">Name *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-stone-300 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all bg-stone-50 focus:bg-white"
                  placeholder="Ihr vollständiger Name"
                />
              </div>
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-stone-700 mb-1">Telefonnummer</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-stone-300 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all bg-stone-50 focus:bg-white"
                  placeholder="Für Rückfragen"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-stone-700 mb-1">E-Mail Adresse *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-stone-300 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all bg-stone-50 focus:bg-white"
                  placeholder="name@beispiel.at"
                />
              </div>
              <div>
                <label htmlFor="requestType" className="block text-sm font-medium text-stone-700 mb-1">Art der Anfrage *</label>
                <select
                  id="requestType"
                  name="requestType"
                  value={formData.requestType}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-stone-300 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all bg-stone-50 focus:bg-white appearance-none"
                >
                  {REQUEST_TYPES.map(type => (
                    <option key={type.value} value={type.value}>{type.label}</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-medium text-stone-700 mb-1">Ihre Nachricht / Details *</label>
              <textarea
                id="message"
                name="message"
                required
                rows={4}
                value={formData.message}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-lg border border-stone-300 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all bg-stone-50 focus:bg-white resize-none"
                placeholder="Bitte beschreiben Sie Ihr Anliegen..."
              />
            </div>

            <div className="bg-stone-50 p-4 rounded-lg border border-stone-200">
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  name="consent"
                  required
                  checked={formData.consent}
                  onChange={handleCheckboxChange}
                  className="mt-1 w-5 h-5 text-primary-600 rounded border-stone-300 focus:ring-primary-500"
                />
                <span className="text-sm text-stone-600">
                  Ich stimme zu, dass meine Angaben zur Kontaktaufnahme und Zuordnung für eventuelle Rückfragen dauerhaft gespeichert werden. Diese Einwilligung können Sie jederzeit mit Wirkung für die Zukunft widerrufen. *
                </span>
              </label>
            </div>

            <button
              type="submit"
              disabled={status === 'submitting' || !formData.consent}
              className={`w-full md:w-auto px-8 py-4 rounded-lg font-semibold text-white flex items-center justify-center gap-2 transition-all shadow-lg hover:shadow-xl
                ${status === 'submitting' || !formData.consent 
                  ? 'bg-stone-400 cursor-not-allowed' 
                  : 'bg-primary-800 hover:bg-primary-900 hover:-translate-y-1'}`}
            >
              {status === 'submitting' ? (
                <span>Wird gesendet...</span>
              ) : (
                <>
                  <Send size={18} />
                  <span>Anfrage absenden</span>
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ContactForm;