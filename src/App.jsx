import React from "react";
import Navbar from "./components/navbar";

const carouselData = [
  { id: 1, img: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400&auto=format&fit=crop&q=60" },
  { id: 2, img: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=400&auto=format&fit=crop&q=60" },
  { id: 3, img: "https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=400&auto=format&fit=crop&q=60" },
  { id: 4, img: "https://images.unsplash.com/photo-1614850523459-c2f4c699c52e?w=400&auto=format&fit=crop&q=60" },
  { id: 5, img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=60" },
  { id: 6, img: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=400&auto=format&fit=crop&q=60" },
];

const galleryData = [
  { id: 1, title: "Mountain Peak", type: "Image", url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=500&auto=format&fit=crop&q=80" },
  { id: 2, title: "Urban Drone B-Roll", type: "Video", url: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=500&auto=format&fit=crop&q=80" },
  { id: 3, title: "Cyberpunk Alley", type: "Image", url: "https://images.unsplash.com/photo-1515621061946-eff1c2a352bd?w=500&auto=format&fit=crop&q=80" },
  { id: 4, title: "Abstract Wave 4K", type: "Video", url: "https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=500&auto=format&fit=crop&q=80" },
  { id: 5, title: "Studio Fashion", type: "Image", url: "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=500&auto=format&fit=crop&q=80" },
  { id: 6, title: "Neon Rain Night", type: "Video", url: "https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=500&auto=format&fit=crop&q=80" },
];

const reviewsData = [
  { id: 1, name: "Alex Rivers", role: "Video Editor", text: "The 4K video assets saved my commercial timeline. Absolutely uncompressed and stunning quality.", avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&auto=format&fit=crop&q=60" },
  { id: 2, name: "Sarah Jenkins", role: "UI/UX Designer", text: "Finding high-resolution textures without copyright headaches is a dream come true. PicFlow is my new homepage.", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=60" },
];

function App() {
  const totalCards = carouselData.length;
  const radius = 190;

  return (
    <div className="bg-[#070b19] min-h-screen w-screen overflow-x-hidden overflow-y-auto relative font-sans select-none pt-20">
      <Navbar />
      
      {/* 3D Spin Carousel Keyframe Configuration Blocks */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes spinCarousel {
          0% { transform: perspective(1000px) rotateX(-10deg) rotateY(0deg); }
          100% { transform: perspective(1000px) rotateX(-10deg) rotateY(360deg); }
        }
        .animate-3d-spin { animation: spinCarousel 25s linear infinite; }
        .scene-container:hover .animate-3d-spin { animation-play-state: paused; }
      `}} />

      {/* ================= HERO SECTION ================= */}
      <section id="home" className="max-w-7xl mx-auto px-6 py-12 md:py-24 flex flex-col md:flex-row items-center justify-between gap-16 min-h-[85vh]">
        
        {/* Left Component Side: Typography Message Column */}
        <div className="flex-1 text-left max-w-xl">
          <span className="text-xs font-bold text-sky-400 tracking-[3px] uppercase bg-sky-500/10 px-3 py-1.5 rounded-full">
            Welcome to PicFlow
          </span>
          <h1 className="text-white text-4xl md:text-6xl font-black tracking-tight mt-5 leading-[1.1]">
            Download Premium <br />
            <span className="text-sky-400">Free Sources.</span>
          </h1>
          <p className="text-slate-400 text-sm md:text-base leading-relaxed mt-4">
            Skip the subscription paywalls. Access uncompressed stock photography portfolios and master-grade 4K video b-rolls compiled explicitly for professional creators.
          </p>
          <div className="flex gap-4 mt-8">
            <a href="#gallery" className="bg-sky-500 hover:bg-sky-600 text-white text-xs font-bold uppercase tracking-widest px-6 py-3.5 rounded-xl shadow-lg shadow-sky-500/10 transition-all duration-200">
              Browse Assets
            </a>
            <a href="#about" className="border border-slate-700 hover:border-slate-500 text-white text-xs font-bold uppercase tracking-widest px-6 py-3.5 rounded-xl transition-all duration-200">
              About Us
            </a>
          </div>
        </div>

        {/* Right Component Side: 3D Stage Space */}
        <div className="flex-1 flex items-center justify-center min-h-[320px] w-full">
          <div className="scene-container relative w-[125px] h-[175px]" style={{ perspective: "1000px" }}>
            <div className="w-full h-full absolute animate-3d-spin" style={{ transformStyle: "preserve-3d" }}>
              {carouselData.map((item, index) => {
                const angle = index * (360 / totalCards);
                return (
                  <div
                    key={item.id}
                    className="absolute inset-0 bg-slate-900/90 backdrop-blur-md rounded-xl overflow-hidden text-white shadow-2xl p-1 border border-slate-800/80 transition-all duration-300 ease-out"
                    style={{ transform: `rotateY(${angle}deg) translateZ(${radius}px)` }}
                  >
                    <img src={item.img} alt="" className="w-full h-full object-cover rounded-lg bg-slate-950" />
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ================= GALLERY VIEW SECTION ================= */}
      <section id="gallery" className="max-w-7xl mx-auto px-6 py-16 text-left border-t border-slate-900">
        <div className="mb-10">
          <span className="text-[10px] font-bold text-slate-500 tracking-[3px] uppercase">Asset Database</span>
          <h2 className="text-white text-2xl md:text-4xl font-extrabold mt-1 tracking-tight">Trending Downloads</h2>
        </div>

        {/* Gallery Multi-Column Card Grid layout mapping space */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {galleryData.map((asset) => (
            <div key={asset.id} className="group relative rounded-2xl overflow-hidden bg-slate-900 border border-slate-800 aspect-[4/3] cursor-pointer">
              <img src={asset.url} alt={asset.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
              
              {/* Overlay Fade Backdrop Mask */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5" />
              
              {/* Overlay Trigger Content */}
              <div className="absolute bottom-0 left-0 w-full p-5 translate-y-3 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300 flex justify-between items-end z-10">
                <div>
                  <span className="text-[9px] font-bold text-sky-400 bg-sky-500/10 px-2 py-0.5 rounded-md uppercase tracking-wider">{asset.type}</span>
                  <h3 className="text-white font-bold text-base mt-1.5">{asset.title}</h3>
                </div>
                <button className="bg-white hover:bg-sky-400 hover:text-white text-slate-950 p-2.5 rounded-xl transition-colors duration-200 shadow-md">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v4M7 10l5 5 5-5M12 15V3"/>
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ================= REVIEWS/TESTIMONIAL SECTION ================= */}
      <section id="reviews" className="max-w-7xl mx-auto px-6 py-16 text-left border-t border-slate-900">
        <div className="mb-10">
          <span className="text-[10px] font-bold text-slate-500 tracking-[3px] uppercase">Creative Network Feedback</span>
          <h2 className="text-white text-2xl md:text-4xl font-extrabold mt-1 tracking-tight">Loved by Global Creators</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {reviewsData.map((review) => (
            <div key={review.id} className="bg-slate-900/40 border border-slate-800/80 p-6 md:p-8 rounded-2xl flex flex-col justify-between gap-6 backdrop-blur-sm">
              <p className="text-slate-300 text-sm md:text-base italic leading-relaxed">
                "{review.text}"
              </p>
              <div className="flex items-center gap-4">
                <img src={review.avatar} alt={review.name} className="w-10 h-10 rounded-full object-cover border border-slate-700" />
                <div>
                  <h4 className="text-white font-bold text-sm">{review.name}</h4>
                  <span className="text-xs text-slate-500">{review.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ================= PLATFORM END CONTEXT FOOTER ================= */}
      <footer id="about" className="w-full max-w-7xl mx-auto px-6 py-10 bg-white rounded-t-[2.5rem] mt-12 text-left">
        <div className="flex flex-col gap-6">
          <div className="flex flex-col md:flex-row gap-6 w-full">
            
            {/* CTA Display Panel */}
            <div className="bg-[#030a16] text-white rounded-[2rem] p-8 md:p-10 flex-[1.6] flex flex-col justify-between min-h-[220px]">
              <div>
                <h2 className="text-3xl md:text-5xl font-semibold tracking-tight leading-tight">
                  Download for <span className="text-sky-400">Free.</span>
                </h2>
                <p className="text-slate-400 text-xs md:text-sm max-w-[85%] mt-3">
                  Providing complete, uncompressed stock media libraries for the international community layout ecosystem.
                </p>
              </div>
              <a href="#gallery" className="bg-white text-[#030a16] hover:bg-slate-100 transition-all duration-200 font-bold text-[10px] tracking-[2px] uppercase px-6 py-3 rounded-xl w-max mt-6 shadow-sm">
                Open Gallery
              </a>
            </div>

            {/* Quick Links Column Structure */}
            <div className="bg-[#F4F9FB] border border-[#E3F0F5] rounded-[2rem] p-8 md:p-10 flex-1 flex flex-col gap-5 justify-start">
              <span className="text-[10px] font-bold text-slate-400 tracking-[3px] uppercase">Library Sections</span>
              <ul className="flex flex-col gap-3">
                {[{ name: "Stock Images", url: "#gallery" }, { name: "Premium Videos", url: "#gallery" }].map((sector) => (
                  <li key={sector.name}>
                    <a href={sector.url} className="group text-[#030a16] hover:text-sky-500 text-base font-semibold flex items-center justify-between transition-colors duration-200 border-b border-gray-200/60 pb-1.5">
                      {sector.name}
                      <span className="text-sm opacity-30 transform translate-y-0.5 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200">↗</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Sub Row Grid blocks info elements */}
          <div className="flex flex-col md:flex-row gap-6 w-full">
            <div className="bg-white border border-gray-100 rounded-[2rem] p-8 md:p-10 flex-[1.6] flex flex-col sm:flex-row justify-between items-start sm:items-center gap-8 shadow-sm">
              <div className="flex gap-16">
                <div className="flex flex-col gap-3">
                  <a href="#home" className="text-gray-500 hover:text-sky-500 font-medium text-sm transition-colors duration-200">Home</a>
                  <a href="#gallery" className="text-gray-500 hover:text-sky-500 font-medium text-sm transition-colors duration-200">Gallery</a>
                </div>
                <div className="flex flex-col gap-3">
                  <a href="#about" className="text-gray-500 hover:text-sky-500 font-medium text-sm transition-colors duration-200">About Us</a>
                  <a href="#signin" className="text-gray-500 hover:text-sky-500 font-medium text-sm transition-colors duration-200">Sign In</a>
                </div>
              </div>
              <div className="sm:text-right">
                <span className="text-[10px] font-bold text-slate-400 tracking-[3px] uppercase">Mobile Access</span>
                <h3 className="text-[#030a16] text-lg font-semibold mt-1">PicFlow Studio</h3>
                <span className="text-[11px] text-slate-400 font-mono tracking-wider">Android & iOS Apps</span>
              </div>
            </div>

            <div className="bg-white border border-gray-100 rounded-[2rem] p-8 md:p-10 flex-1 flex flex-col items-start justify-center gap-4 shadow-sm relative">
              <div className="bg-[#F4F9FB] w-10 h-10 rounded-xl flex items-center justify-center border border-[#E3F0F5]">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#030a16" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
              </div>
              <div className="w-full">
                <a href="mailto:support@picflowmedia.com" className="text-[#030a16] hover:text-sky-500 text-sm font-semibold transition-colors duration-200 block truncate">
                  support@picflowmedia.com
                </a>
              </div>
            </div>
          </div>

          {/* Sub-Footer Copyright Area */}
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 px-2 pt-6 text-[10px] text-slate-400 font-semibold tracking-[2px] uppercase border-t border-gray-100 mt-4">
            <div>© 2026 PicFlow Media Labs</div>
            <div className="flex gap-8">
              <a href="#privacy" className="hover:text-slate-600 transition-colors duration-200">Privacy Policy</a>
              <a href="#terms" className="hover:text-slate-600 transition-colors duration-200">Terms of Use</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;