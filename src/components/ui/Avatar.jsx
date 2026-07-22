import React from 'react';

/**
 * Avatar — shows profile picture or initials fallback.
 *
 * Props:
 *   user      — { name, profilePic }
 *   size      — 'sm' | 'md' | 'lg'
 *   shape     — 'circle' | 'rounded'   (default: 'circle')
 *   className — extra Tailwind classes
 */
const SIZE_MAP = {
  sm: 'w-8 h-8 text-xs',
  md: 'w-12 h-12 text-sm',
  lg: 'w-20 h-20 text-2xl',
};

const SHAPE_MAP = {
  circle:  'rounded-full',
  rounded: 'rounded-2xl',
};

export default function Avatar({ user, size = 'sm', shape = 'circle', className = '' }) {
  const sizeClass  = SIZE_MAP[size]  || SIZE_MAP.sm;
  const shapeClass = SHAPE_MAP[shape] || SHAPE_MAP.circle;
  const initials   = user?.name
    ?.split(' ')
    .map((n) => n[0])
    .slice(0, 2)
    .join('')
    .toUpperCase() || '?';

  if (user?.profilePic) {
    return (
      <img referrerPolicy="no-referrer"
        src={user.profilePic}
        alt={user.name}
        className={`${sizeClass} ${shapeClass} object-cover border-2 border-[#e8fbc0] shrink-0 ${className}`}
      />
    );
  }

  return (
    <div
      className={`${sizeClass} ${shapeClass} bg-teal-800 text-white flex items-center justify-center font-bold shrink-0 ${className}`}
    >
      {initials}
    </div>
  );
}
