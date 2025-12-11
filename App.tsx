import React, { useState } from 'react';
import { Phone, Mail, MapPin, Menu, X, ArrowRight, HeartPulse, Activity, SmilePlus, Moon, Baby, Wind, Check } from 'lucide-react';
import CookieBanner from './components/CookieBanner';
import ContactForm from './components/ContactForm';
import AccessibilityControls from './components/AccessibilityControls';
import { DOCTOR_INFO, SERVICES, METHODS } from './constants';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [fontSizeLevel, setFontSizeLevel] = useState(0);

  // Calculate font size class based on level
  const fontSizeClass = fontSizeLevel === 0 ? '' : fontSizeLevel === 1 ? 'text-lg' : fontSizeLevel === 2 ? 'text-xl' : 'text-2xl';
  const bodyClass = `min-h-screen flex flex-col font-sans text-stone-800 bg-stone-50 selection:bg-primary-200 selection:text-primary-900 ${fontSizeClass}`;

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const LucideIcons: any = { HeartPulse, Activity, SmilePlus, Moon, Baby, Wind };

  return (
    <div className={bodyClass}>
      <CookieBanner />

      {/* Navigation */}
      <header className="fixed top-0 w-full bg-white/95 backdrop-blur-sm border-b border-stone-100 z-40 transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo area */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary-800 rounded-lg flex items-center justify-center text-white font-serif font-bold text-xl shadow-md">
                DZ
              </div>
              <div className="flex flex-col">
                <h1 className="font-serif font-bold text-stone-900 leading-tight">Dr. Dorothea Zauner</h1>
                <span className="text-xs text-stone-500 uppercase tracking-wider font-medium">Allgemeinmedizin & Akupunktur</span>
              </div>
            </div>

            {/* Desktop Menu */}
            <nav className="hidden lg:flex items-center gap-8">
              <a href="#leistungen" className="text-stone-600 hover:text-primary-700 font-medium transition-colors">Leistungen</a>
              <a href="#methoden" className="text-stone-600 hover:text-primary-700 font-medium transition-colors">Methoden</a>
              <a href="#ueber-mich" className="text-stone-600 hover:text-primary-700 font-medium transition-colors">Über mich</a>
              <a href="#kontakt" className="px-5 py-2.5 bg-primary-800 text-white rounded-lg font-medium hover:bg-primary-900 transition-all hover:shadow-lg">Termin vereinbaren</a>
              <div className="pl-4 border-l border-stone-200">
                <AccessibilityControls fontSizeLevel={fontSizeLevel} setFontSizeLevel={setFontSizeLevel} />
              </div>
            </nav>

            {/* Mobile Menu Button */}
            <div className="lg:hidden flex items-center gap-4">
               <AccessibilityControls fontSizeLevel={fontSizeLevel} setFontSizeLevel={setFontSizeLevel} />
              <button onClick={toggleMenu} className="p-2 text-stone-600 hover:bg-stone-100 rounded-lg">
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {isMenuOpen && (
          <div className="lg:hidden bg-white border-t border-stone-100 absolute w-full shadow-lg">
            <div className="px-4 py-6 space-y-4">
              <a href="#leistungen" onClick={toggleMenu} className="block text-lg font-medium text-stone-700">Leistungen</a>
              <a href="#methoden" onClick={toggleMenu} className="block text-lg font-medium text-stone-700">Methoden</a>
              <a href="#ueber-mich" onClick={toggleMenu} className="block text-lg font-medium text-stone-700">Über mich</a>
              <a href="#kontakt" onClick={toggleMenu} className="block w-full text-center px-5 py-3 bg-primary-800 text-white rounded-lg font-medium mt-4">
                Termin vereinbaren
              </a>
            </div>
          </div>
        )}
      </header>

      <main className="flex-grow pt-20">
        {/* Hero Section */}
        <section className="relative bg-primary-50 py-16 lg:py-24 overflow-hidden">
          <div className="absolute top-0 right-0 w-1/2 h-full bg-primary-100/30 skew-x-12 translate-x-20 hidden lg:block"></div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
              <div className="space-y-8 animate-fade-in-up">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-primary-100 text-primary-800 text-sm font-semibold tracking-wide">
                  <span className="w-2 h-2 rounded-full bg-primary-500"></span>
                  Jetzt neue Patienten willkommen
                </div>
                <h2 className="font-serif text-4xl lg:text-6xl font-bold text-stone-900 leading-tight">
                  Ganzheitliche Medizin <br/>
                  <span className="text-primary-800">für Ihr Wohlbefinden</span>
                </h2>
                <p className="text-lg lg:text-xl text-stone-600 max-w-lg leading-relaxed">
                  Dr. Dorothea Zauner – Ihre Spezialistin für Innere Medizin, Rheumatologie und Traditionelle Chinesische Medizin (TCM) in Graz.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <a href="#kontakt" className="px-8 py-4 bg-primary-800 text-white rounded-lg font-semibold hover:bg-primary-900 transition-all shadow-lg hover:shadow-primary-900/20 text-center flex items-center justify-center gap-2">
                    <Phone size={18} />
                    Termin anfragen
                  </a>
                  <a href="#leistungen" className="px-8 py-4 bg-white text-stone-700 border border-stone-200 rounded-lg font-semibold hover:bg-stone-50 transition-all text-center">
                    Leistungen ansehen
                  </a>
                </div>
                
                <div className="pt-6 border-t border-primary-200/50 flex flex-wrap gap-8 text-sm text-stone-600 font-medium">
                  <div className="flex items-center gap-2">
                    <Check size={16} className="text-primary-600" />
                    Alle Kassen
                  </div>
                  <div className="flex items-center gap-2">
                    <Check size={16} className="text-primary-600" />
                    Barrierefreier Zugang
                  </div>
                  <div className="flex items-center gap-2">
                    <Check size={16} className="text-primary-600" />
                    Akuttermine möglich
                  </div>
                </div>
              </div>
              
              <div className="relative">
                <div className="absolute -inset-4 bg-primary-200 rounded-3xl rotate-3 blur-sm"></div>
                {/* Updated Hero Image: Sunny, quiet, empty chairs, window light */}
                <img 
                  src="https://images.unsplash.com/photo-1615461245639-6617056dc3db?auto=format&fit=crop&q=80&w=2070" 
                  alt="Ruhiges, lichtdurchflutetes Wartezimmer mit leeren Stühlen" 
                  className="relative rounded-2xl shadow-2xl w-full h-[500px] object-cover"
                />
                <div className="absolute bottom-6 left-6 bg-white/95 backdrop-blur p-4 rounded-xl shadow-lg max-w-xs border border-stone-100 hidden md:block">
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-primary-100 rounded-lg text-primary-700">
                      <MapPin size={24} />
                    </div>
                    <div>
                      <p className="font-bold text-stone-900">Zentrale Lage in Graz</p>
                      <p className="text-sm text-stone-600 mt-1">Leonhardstrasse 54/1/7<br/>8010 Graz</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* About / Methods Section */}
        <section id="ueber-mich" className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            {/* Modified Doctor Profile Section: Image removed, text centered/widened */}
            <div className="max-w-4xl mx-auto mb-20 text-center md:text-left">
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-stone-900 mb-4">Über mich</h2>
              <div className="w-24 h-1 bg-primary-500 mb-6 mx-auto md:mx-0"></div>
              <h3 className="text-xl font-medium text-primary-800 mb-6">{DOCTOR_INFO.title}</h3>
              <div className="prose prose-lg text-stone-600 leading-relaxed max-w-none">
                <p className="mb-6">
                  Ich nehme mir ausreichend Zeit zur Beratung bzgl. Ihrer Anliegen. Meine Behandlungskonzepte verbinden klassische Schulmedizin mit bewährten Methoden der Traditionellen Chinesischen Medizin. 
                </p>
                <p className="mb-8">
                  Als Allgemeinmedizinerin und Fachärztin für Innere Medizin sowie Rheumatologie ist es mir ein Anliegen, Schmerzen nicht nur symptomatisch zu behandeln, sondern ihre Ursachen ganzheitlich zu verstehen und zu lindern.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 justify-center md:justify-start">
                <span className="px-4 py-2 bg-stone-100 text-stone-700 rounded-full text-sm font-medium">Rheumatologie</span>
                <span className="px-4 py-2 bg-stone-100 text-stone-700 rounded-full text-sm font-medium">Innere Medizin</span>
                <span className="px-4 py-2 bg-stone-100 text-stone-700 rounded-full text-sm font-medium">TCM & Akupunktur</span>
                <span className="px-4 py-2 bg-stone-100 text-stone-700 rounded-full text-sm font-medium">Schmerztherapie</span>
              </div>
            </div>

            <div className="text-center max-w-3xl mx-auto mb-12">
              <h3 className="font-serif text-2xl md:text-3xl font-bold text-stone-900 mb-4">Meine Methoden</h3>
              <p className="text-stone-600">
                Ein breites Spektrum an diagnostischen und therapeutischen Verfahren.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
               {METHODS.map((method, idx) => (
                 <div key={idx} className="bg-stone-50 rounded-xl p-8 border border-stone-100 hover:border-primary-200 transition-colors">
                   <h3 className="font-serif text-xl font-bold text-stone-900 mb-6 flex items-center gap-3">
                     <span className="w-8 h-8 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center text-sm font-bold">
                       {idx + 1}
                     </span>
                     {method.title}
                   </h3>
                   <ul className="space-y-3">
                     {method.items.map((item, i) => (
                       <li key={i} className="flex items-start gap-3 text-stone-600">
                         <span className="w-1.5 h-1.5 rounded-full bg-primary-400 mt-2 shrink-0"></span>
                         {item}
                       </li>
                     ))}
                   </ul>
                 </div>
               ))}
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="leistungen" className="py-20 bg-primary-900 text-stone-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
              <div>
                <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4 text-white">Mein Behandlungsangebot</h2>
                <p className="text-primary-200 max-w-xl text-lg">
                  Spezialisiert auf chronische Schmerzen, Rheumatologie und psychosomatische Beschwerden.
                </p>
              </div>
              <a href="#kontakt" className="text-white border-b border-primary-400 pb-1 hover:text-primary-200 hover:border-primary-200 transition-colors flex items-center gap-2">
                Jetzt Termin anfragen <ArrowRight size={16} />
              </a>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {SERVICES.map((service, idx) => {
                const Icon = LucideIcons[service.icon] || Activity;
                return (
                  <div key={idx} className="bg-white/5 backdrop-blur-sm border border-white/10 p-8 rounded-xl hover:bg-white/10 transition-colors group">
                    <div className="w-12 h-12 bg-primary-800 rounded-lg flex items-center justify-center text-primary-200 mb-6 group-hover:scale-110 transition-transform">
                      <Icon size={24} />
                    </div>
                    <h3 className="text-xl font-serif font-bold mb-3 text-white">{service.title}</h3>
                    <p className="text-primary-100 leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Contact & Map Section */}
        <section className="py-20 bg-stone-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-5 gap-12">
              
              {/* Info Column */}
              <div className="lg:col-span-2 space-y-8">
                <div>
                  <h3 className="font-serif text-2xl font-bold text-stone-900 mb-6">Kontaktinformationen</h3>
                  <div className="space-y-6">
                    <div className="flex items-start gap-4">
                      <div className="p-3 bg-white rounded-lg shadow-sm text-primary-700">
                        <MapPin size={24} />
                      </div>
                      <div>
                        <p className="font-bold text-stone-900">Ordination</p>
                        <p className="text-stone-600">{DOCTOR_INFO.address}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <div className="p-3 bg-white rounded-lg shadow-sm text-primary-700">
                        <Phone size={24} />
                      </div>
                      <div>
                        <p className="font-bold text-stone-900">Telefon</p>
                        <a href={`tel:${DOCTOR_INFO.phone.replace(/\s/g, '')}`} className="text-stone-600 hover:text-primary-800 transition-colors text-lg">
                          {DOCTOR_INFO.phone}
                        </a>
                        <p className="text-xs text-stone-500 mt-1">Bei Fragen rufen Sie mich einfach an.</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <div className="p-3 bg-white rounded-lg shadow-sm text-primary-700">
                        <Mail size={24} />
                      </div>
                      <div>
                        <p className="font-bold text-stone-900">E-Mail</p>
                        <a href={`mailto:${DOCTOR_INFO.email}`} className="text-stone-600 hover:text-primary-800 transition-colors">
                          {DOCTOR_INFO.email}
                        </a>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Google Maps Embed */}
                <div className="bg-white p-2 rounded-xl shadow-md border border-stone-200 h-64 lg:h-80 overflow-hidden relative">
                   {/* Generic placeholder map using iframe to specific address */}
                   <iframe 
                    width="100%" 
                    height="100%" 
                    frameBorder="0" 
                    title="Google Maps Graz"
                    scrolling="no" 
                    src="https://maps.google.com/maps?q=Leonhardstrasse%2054%2C%208010%20Graz&t=&z=15&ie=UTF8&iwloc=&output=embed"
                    className="rounded-lg filter grayscale opacity-90 hover:grayscale-0 hover:opacity-100 transition-all duration-500"
                   ></iframe>
                </div>
              </div>

              {/* Form Column */}
              <div className="lg:col-span-3">
                <ContactForm />
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-stone-900 text-stone-400 py-12 border-t border-stone-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <h4 className="text-white font-serif font-bold text-lg mb-4">{DOCTOR_INFO.name}</h4>
              <p className="text-sm leading-relaxed">
                Ihre Fachärztin für Innere Medizin und Rheumatologie in Graz. Ganzheitliche Behandlung mit Traditioneller Chinesischer Medizin.
              </p>
            </div>
            <div>
              <h4 className="text-white font-serif font-bold text-lg mb-4">Rechtliches</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Impressum</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Datenschutz</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Barrierefreiheitserklärung</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-serif font-bold text-lg mb-4">Notfall</h4>
              <p className="text-sm mb-2">Außerhalb der Ordinationszeiten wenden Sie sich bitte an:</p>
              <p className="font-bold text-white">Ärztefunkdienst: 141</p>
              <p className="font-bold text-white">Rettung: 144</p>
            </div>
          </div>
          <div className="pt-8 border-t border-stone-800 text-center text-xs">
            <p>&copy; {new Date().getFullYear()} Dr. Dorothea Zauner. Alle Rechte vorbehalten.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;