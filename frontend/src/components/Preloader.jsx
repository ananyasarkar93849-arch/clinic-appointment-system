import { useEffect, useState } from "react";

const Preloader = ({ onFinish }) => {
  const [stage, setStage] = useState(0); // 0 = hidden, 1 = logo in, 2 = fade out

  useEffect(() => {
    // 1. Logo appear
    const t1 = setTimeout(() => setStage(1), 100);
    // 2. Fade out after 1.8s
    const t2 = setTimeout(() => setStage(2), 1800);
    // 3. Remove from DOM
    const t3 = setTimeout(() => onFinish(), 2400);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [onFinish]);

  return (
    <div
      className={`fixed inset-0 z-[9999] flex items-center justify-center bg-[#faf9f7] transition-opacity duration-500 ${
        stage === 2 ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      <div
        className={`flex flex-col items-center gap-4 transition-all duration-700 ${
          stage >= 1
            ? "opacity-100 scale-100 translate-y-0"
            : "opacity-0 scale-75 translate-y-8"
        }`}
      >
        {/* Animated Sunrise Logo */}
        <svg className="w-20 h-20 animate-pulse" viewBox="0 0 24 24" fill="none">
          <defs>
            <linearGradient id="sunrise" x1="0" y1="24" x2="24" y2="0">
              <stop offset="0%" stopColor="#ff8a00" />
              <stop offset="100%" stopColor="#ffc837" />
            </linearGradient>
          </defs>
          <path d="M7 15a5 5 0 0 1 10 0Z" fill="url(#sunrise)" />
          <g stroke="url(#sunrise)" strokeWidth="1.8" strokeLinecap="round">
            <path d="M12 3v2.5" />
            <path d="M4.9 5.9l1.8 1.8" />
            <path d="M19.1 5.9l-1.8 1.8" />
            <path d="M2 12.5h2.5" />
            <path d="M19.5 12.5H22" />
            <path d="M2.5 18h19" />
            <path d="M6 21h12" opacity="0.55" />
          </g>
        </svg>

        {/* Brand Name */}
        <h1 className="text-3xl font-extrabold text-gray-900 tracking-wide">
          Sunrise
          <span className="ml-2 text-xs font-semibold uppercase tracking-[2px] text-orange-500 border border-orange-200 rounded-full px-2 py-0.5">
            Clinic
          </span>
        </h1>

        {/* Loading dots */}
        <div className="flex gap-1.5 mt-2">
          <span className="w-2 h-2 rounded-full bg-orange-400 animate-bounce [animation-delay:0ms]" />
          <span className="w-2 h-2 rounded-full bg-orange-400 animate-bounce [animation-delay:150ms]" />
          <span className="w-2 h-2 rounded-full bg-orange-400 animate-bounce [animation-delay:300ms]" />
        </div>
      </div>
    </div>
  );
};

export default Preloader;