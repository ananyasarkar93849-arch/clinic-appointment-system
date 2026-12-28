import { useEffect, useState } from "react";

const AdminLoader = ({ onFinish }) => {
  const [stage, setStage] = useState(0); // 0 = hidden, 1 = lock in, 2 = unlock, 3 = fade out

  useEffect(() => {
    const timers = [
      setTimeout(() => setStage(1), 100),
      setTimeout(() => setStage(2), 900),
      setTimeout(() => setStage(3), 2200),
      setTimeout(() => onFinish(), 2700),
    ];
    return () => timers.forEach(clearTimeout);
  }, [onFinish]);

  const unlocked = stage >= 2;

  return (
    <div
      className={`fixed inset-0 z-[9999] flex items-center justify-center bg-gray-900 transition-opacity duration-500 ${
        stage === 3 ? "opacity-0" : "opacity-100"
      }`}
    >
      <div
        className={`flex flex-col items-center gap-5 transition-all duration-500 ${
          stage >= 1 ? "opacity-100 scale-100" : "opacity-0 scale-50"
        }`}
      >
        {/* Lock + rotating ring */}
        <div className="relative w-28 h-28 flex items-center justify-center">
          <div
            className={`absolute inset-0 rounded-full border-4 transition-colors duration-500 ${
              unlocked
                ? "border-green-400"
                : "border-gray-700 border-t-orange-400 animate-spin"
            }`}
          />
          <svg
            className={`w-14 h-14 transition-colors duration-500 ${
              unlocked ? "text-green-400" : "text-orange-400"
            }`}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {/* Lock handle */}
            <path
              d={unlocked ? "M8 11V7a4 4 0 0 1 7.5-2" : "M8 11V7a4 4 0 0 1 8 0v4"}
            />
            <rect x="5" y="11" width="14" height="10" rx="2" />
            {unlocked ? <path d="M9 16l2 2 4-4" /> : <path d="M12 15v2" />}
          </svg>
        </div>

        <h2 className="text-xl font-bold text-white tracking-wide">
          {unlocked ? "Access Granted" : "Verifying..."}
        </h2>
        <p className="text-sm text-gray-400">Opening admin dashboard</p>

        {/* Progress bar */}
        <div className="w-52 h-1.5 rounded-full bg-gray-700 overflow-hidden">
          <div
            className={`h-full bg-gradient-to-r from-orange-500 to-green-400 transition-all duration-[2000ms] ease-out ${
              stage >= 1 ? "w-full" : "w-0"
            }`}
          />
        </div>
      </div>
    </div>
  );
};

export default AdminLoader;