import React from 'react';

const uniqueId = (() => {
  let count = 0;
  return (prefix) => `${prefix}-${++count}`;
})();

export default function FoliageSVG({ type, style, className }) {
  const gradId = React.useMemo(() => uniqueId(`foliage-${type}`), [type]);

  if (type === 'rose_leaves') {
    return (
      <svg
        viewBox="0 0 100 100"
        className={className}
        style={{
          width: '100%',
          height: '100%',
          display: 'block',
          ...style,
        }}
      >
        <defs>
          <linearGradient id={gradId} x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#2c3b1e" stopOpacity="0.85" />
            <stop offset="50%" stopColor="#486034" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#7a9a5f" stopOpacity="0.85" />
          </linearGradient>
          <filter id="leafShadow" x="-10%" y="-10%" width="120%" height="120%">
            <feDropShadow dx="0" dy="1.5" stdDeviation="1.5" floodOpacity="0.08" />
          </filter>
        </defs>
        <g filter="url(#leafShadow)">
          {/* Main Stem */}
          <path
            d="M 50 92 Q 47 50 50 12"
            fill="none"
            stroke="#3d522a"
            strokeWidth="2"
            strokeLinecap="round"
          />

          {/* Top Leaf */}
          <path
            d="M 50 28 C 42 16 44 2 50 0 C 56 2 58 16 50 28 Z"
            fill={`url(#${gradId})`}
          />
          <path
            d="M 50 28 Q 49 14 50 0"
            fill="none"
            stroke="#202c14"
            strokeWidth="0.8"
            opacity="0.4"
          />

          {/* Right Upper Leaf */}
          <path
            d="M 50 42 C 68 32 78 38 80 44 C 76 50 64 52 50 42 Z"
            fill={`url(#${gradId})`}
          />
          <path
            d="M 50 42 Q 66 38 80 44"
            fill="none"
            stroke="#202c14"
            strokeWidth="0.8"
            opacity="0.4"
          />

          {/* Left Upper Leaf */}
          <path
            d="M 50 48 C 32 38 22 44 20 50 C 24 56 36 58 50 48 Z"
            fill={`url(#${gradId})`}
          />
          <path
            d="M 50 48 Q 34 44 20 50"
            fill="none"
            stroke="#202c14"
            strokeWidth="0.8"
            opacity="0.4"
          />

          {/* Right Lower Leaf */}
          <g transform="rotate(12 50 68)">
            <path
              d="M 50 68 C 70 58 82 64 84 70 C 80 76 66 78 50 68 Z"
              fill={`url(#${gradId})`}
            />
            <path
              d="M 50 68 Q 68 64 84 70"
              fill="none"
              stroke="#202c14"
              strokeWidth="0.8"
              opacity="0.4"
            />
          </g>

          {/* Left Lower Leaf */}
          <g transform="rotate(-12 50 72)">
            <path
              d="M 50 72 C 30 62 18 68 16 74 C 20 80 34 82 50 72 Z"
              fill={`url(#${gradId})`}
            />
            <path
              d="M 50 72 Q 32 68 16 74"
              fill="none"
              stroke="#202c14"
              strokeWidth="0.8"
              opacity="0.4"
            />
          </g>
        </g>
      </svg>
    );
  }

  if (type === 'eucalyptus_leaves') {
    return (
      <svg
        viewBox="0 0 100 100"
        className={className}
        style={{
          width: '100%',
          height: '100%',
          display: 'block',
          ...style,
        }}
      >
        <defs>
          <linearGradient id={gradId} x1="0%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#3d4f45" stopOpacity="0.8" />
            <stop offset="60%" stopColor="#5d786a" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#8fae9d" stopOpacity="0.8" />
          </linearGradient>
          <filter id="eucShadow" x="-10%" y="-10%" width="120%" height="120%">
            <feDropShadow dx="0" dy="1.2" stdDeviation="1.5" floodOpacity="0.06" />
          </filter>
        </defs>
        <g filter="url(#eucShadow)">
          {/* Main Stem */}
          <path
            d="M 50 96 L 50 8"
            fill="none"
            stroke="#4e6156"
            strokeWidth="1.5"
            strokeLinecap="round"
          />

          {/* Pair 1 (Top) */}
          <path
            d="M 50 22 C 32 16 18 25 22 34 C 28 40 45 31 50 22 Z"
            fill={`url(#${gradId})`}
          />
          <path
            d="M 50 22 C 68 16 82 25 78 34 C 72 40 55 31 50 22 Z"
            fill={`url(#${gradId})`}
          />

          {/* Pair 2 (Middle) */}
          <g transform="rotate(-8 50 52)">
            <path
              d="M 50 52 C 26 44 10 56 16 66 C 24 72 44 63 50 52 Z"
              fill={`url(#${gradId})`}
            />
            <path
              d="M 50 52 C 74 44 90 56 84 66 C 76 72 56 63 50 52 Z"
              fill={`url(#${gradId})`}
            />
          </g>

          {/* Pair 3 (Bottom) */}
          <g transform="rotate(8 50 78)">
            <path
              d="M 50 78 C 24 70 6 82 12 94 C 22 100 44 90 50 78 Z"
              fill={`url(#${gradId})`}
            />
            <path
              d="M 50 78 C 76 70 94 82 88 94 C 78 100 56 90 50 78 Z"
              fill={`url(#${gradId})`}
            />
          </g>
        </g>
      </svg>
    );
  }

  return null;
}
