import React from 'react';

/**
 * Branded page-transition loader.
 * Shown inside <Suspense fallback={...}> whenever a lazy-loaded page
 * chunk is still downloading — replaces the old generic spinner with
 * the iRooji logo pulsing inside a spinning brand-colored ring.
 */
export default function PageLoader() {
  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="relative w-20 h-20">
        {/* Spinning ring */}
        <div
          className="absolute inset-0 rounded-full animate-spin"
          style={{
            border: '4px solid #E5E7EB',
            borderTopColor: '#10B981',
            borderRightColor: '#0F766E',
          }}
        />
        {/* Logo, gently pulsing at the center of the ring */}
        <div className="absolute inset-0 flex items-center justify-center">
          <img
            src="/icon.png"
            alt="iRooji"
            className="w-10 h-10 object-contain irooji-loader-pulse"
          />
        </div>
      </div>

      {/* Scoped keyframes for the logo pulse */}
      <style>{`
        @keyframes irooji-pulse {
          0%, 100% { transform: scale(0.9); opacity: 0.75; }
          50%      { transform: scale(1.08); opacity: 1; }
        }
        .irooji-loader-pulse {
          animation: irooji-pulse 1.4s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}
