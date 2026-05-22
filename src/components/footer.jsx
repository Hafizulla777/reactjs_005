import React from 'react';

const Footer = () => {
  return (
    <footer className="w-full max-w-7xl mx-auto px-4 py-10 font-sans bg-white">
      <div className="flex flex-col gap-6">
        
        {/* Top Row Cards */}
        <div className="flex flex-col md:flex-row gap-6 w-full">
          {/* Hero Card */}
          <div className="bg-[#0D6284] text-white rounded-4xl p-8 md:p-10 flex-[1.6] flex flex-col justify-between min-h-80">
            <div>
              <h2 className="text-4xl md:text-5xl font-semibold tracking-tight leading-tight">
                Scale the <span className="text-[#1CA3C4]">Future.</span>
              </h2>
              <p className="text-white/80 text-sm md:text-base leading-relaxed max-w-[85%] mt-4">
                We are building national infrastructure at a monumental scale. Join our vision across Andhra Pradesh.
              </p>
            </div>
            <button className="bg-white text-[#0D6284] hover:bg-slate-100 transition-all duration-200 font-bold text-[11px] tracking-[2px] uppercase px-7 py-3.5 rounded-xl w-max mt-6 active:scale-95 shadow-sm">
              Initiate Project
            </button>
          </div>

          {/* Sectors Card */}
          <div className="bg-[#F4F9FB] border border-[#E3F0F5] rounded-4xl p-8 md:p-10 flex-1 flex flex-col gap-6 justify-start">
            <span className="text-[10px] font-bold text-slate-400 tracking-[3px] uppercase">Sectors</span>
            <ul className="flex flex-col gap-4">
              {[
                { name: 'Solar Infra', url: '#/solar' },
                { name: 'Wind Energy', url: '#/wind' },
                { name: 'Civil Engineering', url: '#/civil' }
              ].map((sector) => (
                <li key={sector.name}>
                  <a href={sector.url} className="group text-[#0D6284] hover:text-[#1CA3C4] text-xl font-semibold flex items-center justify-between transition-colors duration-200 border-b border-gray-100 pb-2">
                    {sector.name}
                    <span className="text-sm opacity-30 transform translate-y-0.5 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200">
                      ↗
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Row Cards */}
        <div className="flex flex-col md:flex-row gap-6 w-full">
          {/* Navigation & Headquarters Card */}
          <div className="bg-white border border-gray-100 rounded-3xl p-8 md:p-10 flex-[1.6] flex flex-col sm:flex-row justify-between items-start sm:items-center gap-8 shadow-sm">
            <div className="flex gap-16">
              <div className="flex flex-col gap-4">
                <a href="#home" className="text-gray-500 hover:text-[#0D6284] font-medium text-sm transition-colors duration-200">Home</a>
                <a href="#tenders" className="text-gray-500 hover:text-[#0D6284] font-medium text-sm transition-colors duration-200">Tenders</a>
              </div>
              <div className="flex flex-col gap-4">
                <a href="#about" className="text-gray-500 hover:text-[#0D6284] font-medium text-sm transition-colors duration-200">About Us</a>
                <a href="#contact" className="text-gray-500 hover:text-[#0D6284] font-medium text-sm transition-colors duration-200">Contact</a>
              </div>
            </div>
            
            <div className="sm:text-right">
              <span className="text-[10px] font-bold text-slate-400 tracking-[3px] uppercase">Headquarters</span>
              <h3 className="text-[#0D6284] text-xl font-semibold mt-1.5">Amaravati, AP</h3>
              <span className="text-[11px] text-slate-400 font-mono tracking-wider">16.50, 80.50</span>
            </div>
          </div>

          {/* Contact Card */}
          <div className="bg-white border border-gray-100 rounded-3xl p-8 md:p-10 flex-1 flex flex-col items-start justify-center gap-4 shadow-sm relative">
            <div className="bg-[#F4F9FB] w-10 h-10 rounded-xl flex items-center justify-center border border-[#E3F0F5]">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0D6284" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <polyline points="22,6 12,13 2,6" />
              </svg>
            </div>
            <div className="w-full">
              <a href="mailto:contact@kionprojects.com" className="text-[#0D6284] hover:text-[#1CA3C4] text-lg font-semibold transition-colors duration-200 block truncate">
                contact@kionprojects.com
              </a>
              <div className="flex gap-4 mt-3">
                <a href="#linkedin" className="text-gray-400 hover:text-[#0D6284] text-xs font-bold transition-colors duration-200 tracking-wider">LN</a>
                <a href="#twitter" className="text-gray-400 hover:text-[#0D6284] text-xs font-bold transition-colors duration-200 tracking-wider">X</a>
              </div>
            </div>
          </div>
        </div>

        {/* Sub-Footer Copyright Area */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 px-2 pt-6 text-[10px] text-slate-400 font-semibold tracking-[2px] uppercase border-t border-gray-50 mt-4">
          <div>© 2026 KION Projects and Industries</div>
          <div className="flex gap-8">
            <a href="#privacy" className="hover:text-slate-600 transition-colors duration-200">Privacy</a>
            <a href="#terms" className="hover:text-slate-600 transition-colors duration-200">Terms</a>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;