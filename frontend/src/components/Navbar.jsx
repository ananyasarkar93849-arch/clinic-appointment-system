const Navbar = () => {
  return (
    <header className="absolute top-8 left-0 right-0 z-50 flex justify-center px-4 animate-slide-down">
      {/* Floating Glassmorphic Pill */}
      <div className="flex items-center gap-3 rounded-full bg-white/10 backdrop-blur-lg border border-white/20 px-8 py-3 shadow-2xl transition-all duration-500 hover:bg-white/20 hover:scale-105 hover:shadow-orange-500/40 cursor-pointer group">
        
        {/* Animated Sunrise Icon */}
        <svg 
          className="w-8 h-8 text-orange-400 transition-transform duration-700 group-hover:rotate-180" 
          viewBox="0 0 24 24" 
          fill="none"
        >
          <defs>
            <linearGradient id="sunrise" x1="0" y1="24" x2="24" y2="0">
              <stop offset="0%" stopColor="#ff8a00" />
              <stop offset="100%" stopColor="#ffc837" />
            </linearGradient>
          </defs>
          <path d="M7 15a5 5 0 0110 0Z" fill="url(#sunrise)" />
          <g stroke="url(#sunrise)" strokeWidth="1.8" strokeLinecap="round">
            <path d="M12 3v2.5" /><path d="M4.9 5.9l1.8 1.8" /><path d="M19.1 5.9l-1.8 1.8" />
            <path d="M2 12.5h2.5" /><path d="M19.5 12.5H22" /><path d="M2.5 18h19" />
            <path d="M6 21h12" opacity="0.55" />
          </g>
        </svg>

        {/* Brand Name */}
        <span className="text-xl font-bold text-black tracking-wide">
          Sunrise <span className="text-orange-400">Clinic</span>
        </span>
      </div>
    </header>
  );
};

export default Navbar;