import React, { useEffect, useState } from 'react';

export default function App() {
  const [formData, setFormData] = useState({
    name: '',
    contact: '',
    email: '',
  });
  const [status, setStatus] = useState({ type: 'idle', message: '' });
  const [savedCount, setSavedCount] = useState(0);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  useEffect(() => {
    const fetchSavedCount = async () => {
      try {
        const response = await fetch('/api/contact-count');
        const data = await response.json();

        if (response.ok) {
          setSavedCount(data.count ?? 0);
        }
      } catch (error) {
        console.error('Unable to load saved contact count', error);
      }
    };

    fetchSavedCount();
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus({ type: 'loading', message: 'Saving your details...' });

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Unable to save your request.');
      }

      setStatus({ type: 'success', message: 'Thanks! Your details were saved successfully.' });
      setSavedCount(data.count ?? savedCount + 1);
      setFormData({ name: '', contact: '', email: '' });
    } catch (error) {
      setStatus({ type: 'error', message: error.message || 'Something went wrong.' });
    }
  };

  return (
    <div className="bg-white min-h-screen text-[#191A23] font-sans antialiased selection:bg-[#B9FF66]">
      {/* Dynamic Font Loading */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;700&display=swap');
        .font-sans {
          font-family: 'Space Grotesk', sans-serif;
        }
      `}</style>

      {/* --- HEADER / NAVIGATION --- */}
      <header className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <nav className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-2 cursor-pointer">
            <svg width="28" height="28" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M18 0 L36 18 L18 36 L0 18 Z" fill="#191A23"/>
              <path d="M18 9 L27 18 L18 27 L9 18 Z" fill="#B9FF66"/>
            </svg>
            <span className="text-2xl font-bold tracking-tight text-[#191A23]">Zoher</span>
          </div>

          {/* Nav Links */}
          <div className="hidden md:flex items-center space-x-8">
            <a href="#about" className="text-gray-800 hover:text-black transition-colors font-medium">About us</a>
            <a href="#services" className="text-gray-800 hover:text-black transition-colors font-medium">Services</a>
            <a href="#use-cases" className="text-gray-800 hover:text-black transition-colors font-medium">Solutions</a>
            <a href="#pricing" className="text-gray-800 hover:text-black transition-colors font-medium">Pricing</a>
            <a href="#blog" className="text-gray-800 hover:text-black transition-colors font-medium">Insights</a>
            <a href="#quote" className="border border-[#191A23] rounded-xl px-5 py-2.5 font-medium hover:bg-[#191A23] hover:text-white transition-all duration-200">
              Request a quote
            </a>
          </div>

          {/* Mobile Menu Icon */}
          <div className="md:hidden">
            <button className="text-[#191A23] p-2 focus:outline-none">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </nav>
      </header>

      {/* --- HERO SECTION --- */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left Column */}
          <div className="space-y-6">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight tracking-tight">
              Building powerful<br />software products<br />for modern teams
            </h1>
            <p className="text-lg text-gray-700 max-w-lg leading-relaxed">
              Zoher creates custom web platforms, SaaS products, and digital experiences that help companies launch faster, scale smarter, and serve customers better.
            </p>
            <button className="bg-[#191A23] text-white hover:bg-[#B9FF66] hover:text-[#191A23] border border-[#191A23] transition-colors duration-300 rounded-xl px-7 py-4 text-lg font-medium shadow-[0_4px_0_0_rgba(0,0,0,0.1)]">
              Schedule a discovery call
            </button>
          </div>

          {/* Right Column (Hero Megaphone SVG) */}
          <div className="flex justify-center items-center">
            <svg viewBox="0 0 400 400" className="w-full h-auto max-w-md" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* Ellipse rings */}
              <ellipse cx="200" cy="220" rx="140" ry="40" stroke="#191A23" strokeWidth="2" strokeDasharray="6 6" />
              <ellipse cx="200" cy="220" rx="110" ry="30" stroke="#B9FF66" strokeWidth="2" />
              <ellipse cx="200" cy="220" rx="80" ry="20" stroke="#191A23" strokeWidth="1" />

              {/* Sparkles / Stars */}
              <path d="M300,100 L303,115 L318,118 L303,121 L300,136 L297,121 L282,118 L297,115 Z" fill="#191A23" />
              <path d="M90,260 L92,270 L102,272 L92,274 L90,284 L88,274 L78,272 L88,270 Z" fill="#191A23" />
              
              {/* Main Megaphone */}
              <rect x="230" y="220" width="18" height="40" rx="9" transform="rotate(-30 230 220)" fill="#191A23" stroke="#191A23" strokeWidth="2" />
              <path d="M160,180 L240,140 L255,170 L175,210 Z" fill="#191A23" />
              <path d="M163,178 L232,143 L245,168 L176,203 Z" fill="#B9FF66" stroke="#191A23" strokeWidth="2" />
              <path d="M232,143 L235,115 C235,100 245,95 260,95 C275,95 285,100 285,115 L252,182" fill="none" stroke="#191A23" strokeWidth="2" />
              <ellipse cx="160" cy="192" rx="20" ry="35" transform="rotate(-30 160 192)" fill="#FFFFFF" stroke="#191A23" strokeWidth="3" />
              
              {/* Floating element icons */}
              <g transform="translate(320, 80)">
                <circle cx="20" cy="20" r="18" fill="#FFFFFF" stroke="#191A23" strokeWidth="2" />
                <path d="M20,26 L19,25 C15,21.5 13,19.2 13,16.5 C13,14.3 14.7,12.5 17,12.5 C18.3,12.5 19.5,13.1 20,14 C20.5,13.1 21.7,12.5 23,12.5 C25.3,12.5 27,14.3 27,16.5 C27,19.2 25,21.5 21,25 Z" fill="#FF5E5E" />
              </g>
              
              <g transform="translate(340, 150)">
                <circle cx="20" cy="20" r="18" fill="#B9FF66" stroke="#191A23" strokeWidth="2" />
                <circle cx="16" cy="20" r="3" fill="#191A23" />
                <circle cx="24" cy="14" r="3" fill="#191A23" />
                <circle cx="24" cy="26" r="3" fill="#191A23" />
                <line x1="18.5" y1="18.5" x2="21.5" y2="15.5" stroke="#191A23" strokeWidth="2" />
                <line x1="18.5" y1="21.5" x2="21.5" y2="24.5" stroke="#191A23" strokeWidth="2" />
              </g>
              
              <g transform="translate(325, 220)">
                <circle cx="20" cy="20" r="18" fill="#FFFFFF" stroke="#191A23" strokeWidth="2" />
                <path d="M17,14 L26,20 L17,26 Z" fill="#191A23" />
              </g>

              <g transform="translate(290, 280)">
                <circle cx="20" cy="20" r="18" fill="#B9FF66" stroke="#191A23" strokeWidth="2" />
                <path d="M20,11 C16.7,11 14,13.7 14,17 C14,21.2 20,29 20,29 C20,29 26,21.2 26,17 C26,13.7 23.3,11 20,11 Z M20,19.5 C18.6,19.5 17.5,18.4 17.5,17 C17.5,15.6 18.6,14.5 20,14.5 C21.4,14.5 22.5,15.6 22.5,17 C22.5,18.4 21.4,19.5 20,19.5 Z" fill="#191A23" />
              </g>
            </svg>
          </div>
        </div>
      </section>

      {/* --- LOGO STRIP --- */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-wrap justify-between items-center gap-8 md:gap-4 filter grayscale contrast-200 opacity-60">
          <span className="text-2xl font-bold font-mono tracking-tight">amazon</span>
          <span className="text-2xl font-bold italic font-sans tracking-tight">dribbble</span>
          <span className="text-2xl font-bold tracking-tight">HubSpot</span>
          <span className="text-2xl font-semibold tracking-wide border-2 border-black px-1.5 rounded-sm">Notion</span>
          <span className="text-2xl font-extrabold tracking-widest uppercase">Netflix</span>
          <span className="text-2xl font-bold tracking-tight text-blue-600">zoom</span>
        </div>
      </section>

      {/* --- SERVICES SECTION --- */}
      <section id="services" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col md:flex-row items-start md:items-center gap-6 mb-16">
          <h2 className="bg-[#B9FF66] text-[#191A23] px-5 py-1.5 rounded-xl text-3xl font-bold border border-[#191A23]">
            Services
          </h2>
          <p className="text-gray-700 max-w-xl text-lg">
            We design and build software solutions that help businesses automate workflows, improve customer journeys, and grow with confidence.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* Card 1: SEO */}
          <div className="border border-[#191A23] rounded-[32px] p-8 md:p-12 flex justify-between bg-white shadow-[0_5px_0_0_rgba(25,26,35,1)] hover:translate-y-[-2px] transition-transform duration-200">
            <div className="flex flex-col justify-between">
              <div>
                <span className="bg-[#B9FF66] text-[#191A23] text-xl sm:text-2xl font-semibold px-2 py-1 rounded-md inline-block w-fit mb-1 border border-[#191A23]/10">Custom web</span>
                <span className="bg-[#B9FF66] text-[#191A23] text-xl sm:text-2xl font-semibold px-2 py-1 rounded-md inline-block w-fit border border-[#191A23]/10">applications</span>
              </div>
              <div className="flex items-center space-x-3 cursor-pointer group mt-8">
                <div className="w-10 h-10 rounded-full bg-[#191A23] flex items-center justify-center group-hover:rotate-45 transition-transform duration-300">
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path d="M1 13 L13 1 M13 1 H4 M13 1 V10" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <span className="font-semibold text-lg">Learn more</span>
              </div>
            </div>
            <svg viewBox="0 0 150 150" className="w-24 h-24 sm:w-32 sm:h-32 self-end" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="10" y="30" width="130" height="90" rx="8" stroke="#191A23" strokeWidth="2" fill="white" />
              <circle cx="25" cy="45" r="3" fill="#191A23" />
              <circle cx="35" cy="45" r="3" fill="#191A23" />
              <circle cx="45" cy="45" r="3" fill="#191A23" />
              <line x1="10" y1="55" x2="140" y2="55" stroke="#191A23" strokeWidth="2" />
              <rect x="25" y="70" width="50" height="35" rx="4" fill="#B9FF66" stroke="#191A23" strokeWidth="2" />
              <circle cx="105" cy="85" r="18" stroke="#191A23" strokeWidth="2" strokeDasharray="4 4" />
              <line x1="115" y1="95" x2="130" y2="110" stroke="#191A23" strokeWidth="3" strokeLinecap="round" />
            </svg>
          </div>

          {/* Card 2: PPC */}
          <div className="border border-[#191A23] rounded-[32px] p-8 md:p-12 flex justify-between bg-[#191A23] shadow-[0_5px_0_0_rgba(25,26,35,1)] hover:translate-y-[-2px] transition-transform duration-200">
            <div className="flex flex-col justify-between">
              <div>
                <span className="bg-white text-[#191A23] text-xl sm:text-2xl font-semibold px-2 py-1 rounded-md inline-block w-fit mb-1">SaaS product</span>
                <span className="bg-white text-[#191A23] text-xl sm:text-2xl font-semibold px-2 py-1 rounded-md inline-block w-fit">development</span>
              </div>
              <div className="flex items-center space-x-3 cursor-pointer group mt-8">
                <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center group-hover:rotate-45 transition-transform duration-300">
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path d="M1 13 L13 1 M13 1 H4 M13 1 V10" stroke="#191A23" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <span className="font-semibold text-white text-lg">Learn more</span>
              </div>
            </div>
            <svg viewBox="0 0 150 150" className="w-24 h-24 sm:w-32 sm:h-32 self-end" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="10" y="30" width="130" height="90" rx="8" stroke="white" strokeWidth="2" fill="#191A23" />
              <circle cx="25" cy="45" r="3" fill="white" />
              <circle cx="35" cy="45" r="3" fill="white" />
              <circle cx="45" cy="45" r="3" fill="white" />
              <line x1="10" y1="55" x2="140" y2="55" stroke="white" strokeWidth="2" />
              <rect x="25" y="70" width="70" height="30" rx="4" stroke="white" strokeWidth="2" fill="#191A23" />
              <line x1="35" y1="80" x2="85" y2="80" stroke="white" strokeWidth="2" />
              <line x1="35" y1="90" x2="65" y2="90" stroke="white" strokeWidth="2" />
              <path d="M100,90 L120,110 L112,112 L122,125 L115,130 L105,117 L95,125 Z" fill="#B9FF66" stroke="white" strokeWidth="2" />
            </svg>
          </div>

          {/* Card 3: Social Media */}
          <div className="border border-[#191A23] rounded-[32px] p-8 md:p-12 flex justify-between bg-[#191A23] shadow-[0_5px_0_0_rgba(25,26,35,1)] hover:translate-y-[-2px] transition-transform duration-200">
            <div className="flex flex-col justify-between">
              <div>
                <span className="bg-white text-[#191A23] text-xl sm:text-2xl font-semibold px-2 py-1 rounded-md inline-block w-fit mb-1">UI/UX design</span>
                <span className="bg-white text-[#191A23] text-xl sm:text-2xl font-semibold px-2 py-1 rounded-md inline-block w-fit">systems</span>
              </div>
              <div className="flex items-center space-x-3 cursor-pointer group mt-8">
                <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center group-hover:rotate-45 transition-transform duration-300">
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path d="M1 13 L13 1 M13 1 H4 M13 1 V10" stroke="#191A23" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <span className="font-semibold text-white text-lg">Learn more</span>
              </div>
            </div>
            <svg viewBox="0 0 150 150" className="w-24 h-24 sm:w-32 sm:h-32 self-end" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="20" y="30" width="110" height="80" rx="12" fill="#B9FF66" stroke="white" strokeWidth="2" />
              <path d="M75,110 L90,130 L95,110 Z" fill="#B9FF66" stroke="white" strokeWidth="2" />
              <circle cx="45" cy="65" r="6" fill="#191A23" />
              <circle cx="75" cy="65" r="6" fill="#191A23" />
              <circle cx="105" cy="65" r="6" fill="#191A23" />
              <rect x="90" y="15" width="40" height="40" rx="8" fill="white" stroke="#191A23" strokeWidth="2" />
              <path d="M110,35 L109,34 C106,31 104.5,29 104.5,27 C104.5,25 106,23.5 108,23.5 C109,23.5 110,24 110.5,24.5 C111,24 112,23.5 113,23.5 C115,23.5 116.5,25 116.5,27 C116.5,29 115,31 112,34 Z" fill="#FF5E5E" />
            </svg>
          </div>

          {/* Card 4: Email */}
          <div className="border border-[#191A23] rounded-[32px] p-8 md:p-12 flex justify-between bg-white shadow-[0_5px_0_0_rgba(25,26,35,1)] hover:translate-y-[-2px] transition-transform duration-200">
            <div className="flex flex-col justify-between">
              <div>
                <span className="bg-[#B9FF66] text-[#191A23] text-xl sm:text-2xl font-semibold px-2 py-1 rounded-md inline-block w-fit mb-1 border border-[#191A23]/10">API &</span>
                <span className="bg-[#B9FF66] text-[#191A23] text-xl sm:text-2xl font-semibold px-2 py-1 rounded-md inline-block w-fit border border-[#191A23]/10">integration</span>
              </div>
              <div className="flex items-center space-x-3 cursor-pointer group mt-8">
                <div className="w-10 h-10 rounded-full bg-[#191A23] flex items-center justify-center group-hover:rotate-45 transition-transform duration-300">
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path d="M1 13 L13 1 M13 1 H4 M13 1 V10" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <span className="font-semibold text-lg">Learn more</span>
              </div>
            </div>
            <svg viewBox="0 0 150 150" className="w-24 h-24 sm:w-32 sm:h-32 self-end" fill="none" xmlns="http://www.w3.org/2000/svg">
              <g transform="rotate(-15 75 75)">
                <rect x="15" y="40" width="120" height="70" rx="6" stroke="#191A23" strokeWidth="2" fill="white" />
                <path d="M15,40 L75,85 L135,40" stroke="#191A23" strokeWidth="2" fill="none" />
                <path d="M15,110 L55,75" stroke="#191A23" strokeWidth="2" />
                <path d="M135,110 L95,75" stroke="#191A23" strokeWidth="2" />
              </g>
              <line x1="10" y1="25" x2="30" y2="25" stroke="#B9FF66" strokeWidth="3" strokeLinecap="round" />
              <line x1="5" y1="50" x2="20" y2="50" stroke="#191A23" strokeWidth="2" strokeLinecap="round" />
              <line x1="120" y1="130" x2="140" y2="130" stroke="#B9FF66" strokeWidth="3" strokeLinecap="round" />
            </svg>
          </div>
        </div>
      </section>

      {/* --- CTA BANNER --- */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-[#F3F3F3] rounded-[32px] p-8 md:p-16 flex flex-col md:flex-row justify-between items-center relative overflow-hidden border border-[#191A23]/5 shadow-sm">
          <div className="space-y-6 max-w-xl">
            <h3 className="text-3xl md:text-4xl font-bold text-[#191A23] tracking-tight">
              Let's build your next product milestone
            </h3>
            <p className="text-gray-700 text-lg leading-relaxed">
              Partner with Zoher to launch reliable software, streamline operations, and create a digital experience your customers will love.
            </p>
            <button className="bg-[#191A23] text-white hover:bg-white hover:text-[#191A23] border border-[#191A23] transition-colors duration-300 rounded-xl px-7 py-4 text-lg font-medium shadow-sm">
              Request a free consultation
            </button>
          </div>

          <div className="mt-8 md:mt-0 flex justify-center">
            <svg viewBox="0 0 200 200" className="w-48 h-48 md:w-56 md:h-56" fill="none" xmlns="http://www.w3.org/2000/svg">
              <ellipse cx="100" cy="110" rx="70" ry="15" stroke="#191A23" strokeWidth="1.5" strokeDasharray="4 4" transform="rotate(-10 100 110)" />
              <ellipse cx="100" cy="110" rx="90" ry="20" stroke="#191A23" strokeWidth="1.5" transform="rotate(-15 100 110)" />
              <path d="M100,140 L104,152 L116,156 L104,160 L100,172 L96,160 L84,156 L96,152 Z" fill="#B9FF66" stroke="#191A23" strokeWidth="1.5" />
              <path d="M160,110 L163,118 L171,121 L163,124 L160,132 L157,124 L149,121 L157,118 Z" fill="#E0E0E0" stroke="#191A23" strokeWidth="1.5" />
              <circle cx="100" cy="100" r="30" fill="#191A23" stroke="#191A23" strokeWidth="2" />
              <ellipse cx="90" cy="98" rx="3.5" ry="7" fill="white" />
              <ellipse cx="110" cy="98" rx="3.5" ry="7" fill="white" />
            </svg>
          </div>
        </div>
      </section>

      {/* --- CONTACT FORM --- */}
      <section id="quote" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col md:flex-row items-start md:items-center gap-6 mb-10">
          <h2 className="bg-[#B9FF66] text-[#191A23] px-5 py-1.5 rounded-xl text-3xl font-bold border border-[#191A23]">
            Contact us
          </h2>
          <p className="text-gray-700 max-w-xl text-lg">
            Share your details and we will reach out with the right support for your project.
          </p>
        </div>

        <div className="bg-[#191A23] text-white rounded-[32px] p-8 md:p-16 shadow-md">
          <div className="mb-6 inline-flex items-center rounded-full border border-[#B9FF66]/60 bg-[#B9FF66] px-4 py-2 text-sm font-semibold text-[#191A23]">
            Saved contacts: {savedCount}
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-10 items-start">
            <div className="space-y-4">
              <p className="text-gray-300 text-base leading-relaxed">
                Tell us about your goals, and we will help you move forward with clarity and confidence.
              </p>
              <div className="rounded-2xl border border-white/10 bg-white/10 p-5">
                <p className="text-sm uppercase tracking-[0.2em] text-[#B9FF66]">What we need</p>
                <ul className="mt-3 space-y-2 text-sm text-gray-300">
                  <li>• Your name</li>
                  <li>• A contact number or preferred contact method</li>
                  <li>• Your email address</li>
                </ul>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 rounded-2xl border border-white/10 bg-white/10 p-6">
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-200" htmlFor="name">Name</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-white/20 bg-[#F3F3F3] px-4 py-3 text-[#191A23] outline-none focus:border-[#B9FF66]"
                  placeholder="Enter your name"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-200" htmlFor="contact">Contact</label>
                <input
                  id="contact"
                  name="contact"
                  type="text"
                  required
                  value={formData.contact}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-white/20 bg-[#F3F3F3] px-4 py-3 text-[#191A23] outline-none focus:border-[#B9FF66]"
                  placeholder="Phone or preferred contact"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-200" htmlFor="email">Email</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-white/20 bg-[#F3F3F3] px-4 py-3 text-[#191A23] outline-none focus:border-[#B9FF66]"
                  placeholder="Enter your email"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-xl bg-[#B9FF66] px-5 py-3 text-lg font-semibold text-[#191A23] transition-colors hover:bg-white"
              >
                Send request
              </button>

              {status.message ? (
                <p className={`text-sm ${status.type === 'success' ? 'text-[#B9FF66]' : 'text-red-300'}`}>
                  {status.message}
                </p>
              ) : null}
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}