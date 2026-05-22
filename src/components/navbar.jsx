import React, { useState, useRef } from "react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);
  const [pillStyles, setPillStyles] = useState({
    left: 0,
    top: 0,
    width: 0,
    height: 0,
    opacity: 0,
  });

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "Gallery", href: "#gallery" },
    { name: "About", href: "#about" },
  ];

  // Tracks cursor position across link items dynamically
  const handleMouseEnter = (e) => {
    const target = e.currentTarget;
    if (!containerRef.current) return;

    const containerRect = containerRef.current.getBoundingClientRect();
    const targetRect = target.getBoundingClientRect();

    setPillStyles({
      left: targetRect.left - containerRect.left,
      top: targetRect.top - containerRect.top,
      width: targetRect.width,
      height: targetRect.height,
      opacity: 1,
    });
  };

  const handleMouseLeave = () => {
    setPillStyles((prev) => ({ ...prev, opacity: 0 }));
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-gray-100 px-6 py-4 flex items-center justify-between text-left">
      {/* Brand Logo */}
      <div className="flex items-center">
        <a href="#home" className="text-2xl font-black tracking-wider text-[#030a16] flex items-center gap-1">
          Pic<span className="text-sky-500">Flow</span>
        </a>
      </div>

      {/* Desktop Navigation Links Container */}
      <div
        ref={containerRef}
        onMouseLeave={handleMouseLeave}
        className="hidden md:flex relative bg-[#F4F9FB] border border-[#E3F0F5] rounded-full px-2 py-1.5 items-center gap-1 shadow-sm"
      >
        {/* Sliding Pill Indicator Background */}
        <div
          className="absolute bg-white border border-[#D0E6F0] rounded-full shadow-sm transition-all duration-300 ease-out pointer-events-none"
          style={{
            left: `${pillStyles.left}px`,
            top: `${pillStyles.top}px`,
            width: `${pillStyles.width}px`,
            height: `${pillStyles.height}px`,
            opacity: pillStyles.opacity,
          }}
        />

        {/* Generated Links */}
        {navLinks.map((link) => (
          <a
            key={link.name}
            href={link.href}
            onMouseEnter={handleMouseEnter}
            className="relative z-10 px-5 py-1.5 text-xs font-semibold uppercase tracking-wider text-gray-600 rounded-full transition-colors duration-200 hover:text-sky-600"
          >
            {link.name}
          </a>
        ))}
      </div>

      {/* Action Button (Desktop Only) */}
      <div className="hidden md:block">
        <a href="#signin" className="bg-[#030a16] hover:bg-sky-500 text-white text-xs font-bold uppercase tracking-widest px-6 py-3 rounded-xl shadow-sm transition-all duration-200 active:scale-95">
          Sign In
        </a>
      </div>

      {/* Hamburger Toggle Button (Mobile Only) */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="md:hidden flex flex-col justify-center items-center w-8 h-8 gap-1.5 z-50 focus:outline-none"
        aria-label="Toggle Menu"
      >
        <span className={`h-0.5 w-6 bg-[#030a16] transition-all duration-300 ${isOpen ? "rotate-45 translate-y-2" : ""}`} />
        <span className={`h-0.5 w-6 bg-[#030a16] transition-all duration-200 ${isOpen ? "opacity-0" : ""}`} />
        <span className={`h-0.5 w-6 bg-[#030a16] transition-all duration-300 ${isOpen ? "-rotate-45 -translate-y-2" : ""}`} />
      </button>

      {/* Mobile Drawer Panel */}
      <div
        className={`fixed top-0 right-0 h-screen w-72 bg-white shadow-2xl border-l border-gray-100 z-40 p-8 pt-24 transform transition-transform duration-300 ease-in-out flex flex-col justify-between md:hidden ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex flex-col gap-6">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="text-lg font-bold text-gray-800 hover:text-sky-500 transition-colors duration-150"
            >
              {link.name}
            </a>
          ))}
        </div>
        <div>
          <a
            href="#signin"
            onClick={() => setIsOpen(false)}
            className="block text-center bg-[#030a16] text-white font-bold uppercase tracking-wider text-xs py-4 rounded-xl shadow-md w-full"
          >
            Sign In
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;