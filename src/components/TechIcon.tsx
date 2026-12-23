import React from 'react';
import {
  Braces,
  Database,
  Globe,
  Lock,
  Network,
  Send,
} from 'lucide-react';
import { TechSkillItem } from '../types';

/**
 * Authentic multi-color SVG brand logos matching the clean bordered-tile TechLogo aesthetic.
 * Every mark renders inline with zero external CDN dependencies.
 */
export const TechLogoMark: React.FC<{
  iconKey: TechSkillItem['iconKey'];
  className?: string;
}> = ({ iconKey, className = 'h-7 w-7' }) => {
  switch (iconKey) {
    case 'java':
      // Authentic Java coffee mug
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M11 4c0 1.5-2 2-2 3.5M14.5 3.5c0 1.5-2 2-2 3.5"
            stroke="#5382A1"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M6 10h10v5a4 4 0 0 1-4 4h-2a4 4 0 0 1-4-4v-5z"
            fill="#EA2D2E"
            fillOpacity="0.16"
            stroke="#EA2D2E"
            strokeWidth="1.7"
          />
          <path
            d="M16 11h1.5a2 2 0 0 1 0 4H16"
            stroke="#EA2D2E"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          <path d="M5 21h12" stroke="#5382A1" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );

    case 'python':
      // Authentic Python twin snakes
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            fill="#3776AB"
            d="M11.9 3C8.5 3 8.8 4.5 8.8 4.5V7h3.2v1H7S4.5 7.7 4.5 11.2s2.2 3.4 2.2 3.4H8v-1.8s-.1-2.2 2.2-2.2h3.1s2.1 0 2.1-2V5.1S15.7 3 11.9 3zm-1.4 1.6a.7.7 0 1 1 0 1.4.7.7 0 0 1 0-1.4z"
          />
          <path
            fill="#FFD43B"
            d="M12.1 21c3.4 0 3.1-1.5 3.1-1.5V17H12v-1h5s2.5.3 2.5-3.2-2.2-3.4-2.2-3.4H16v1.8s.1 2.2-2.2 2.2h-3.1s-2.1 0-2.1 2v3.5s-.3 2.1 3.5 2.1zm1.4-1.6a.7.7 0 1 1 0-1.4.7.7 0 0 1 0-1.4z"
          />
        </svg>
      );

    case 'react':
      // Authentic React atom
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="1.9" fill="#00B4D8" />
          <ellipse cx="12" cy="12" rx="9" ry="3.4" stroke="#00B4D8" strokeWidth="1.4" />
          <ellipse
            cx="12"
            cy="12"
            rx="9"
            ry="3.4"
            stroke="#00B4D8"
            strokeWidth="1.4"
            transform="rotate(60 12 12)"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9"
            ry="3.4"
            stroke="#00B4D8"
            strokeWidth="1.4"
            transform="rotate(120 12 12)"
          />
        </svg>
      );

    case 'nodejs':
      // Authentic Node.js hexagon
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M12 2.5L20 7v10l-8 4.5L4 17V7l8-4.5z"
            fill="#339933"
            fillOpacity="0.16"
            stroke="#339933"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M9.5 15V9l5 6V9"
            stroke="#339933"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'typescript':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="2.5" y="2.5" width="19" height="19" rx="3.5" fill="#3178C6" />
          <text
            x="12.5"
            y="16.5"
            textAnchor="middle"
            fill="#fff"
            fontSize="9.5"
            fontWeight="700"
            fontFamily="sans-serif"
          >
            TS
          </text>
        </svg>
      );

    case 'javascript':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="2.5" y="2.5" width="19" height="19" rx="3.5" fill="#F7DF1E" />
          <text
            x="12.5"
            y="16.5"
            textAnchor="middle"
            fill="#0B0F19"
            fontSize="9.5"
            fontWeight="800"
            fontFamily="sans-serif"
          >
            JS
          </text>
        </svg>
      );

    case 'cpp':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            d="M12 2.5L20 7v10l-8 4.5L4 17V7l8-4.5z"
            fill="#00599C"
          />
          <path
            d="M12 2.5L20 7l-8 5L4 7l8-4.5z"
            fill="#659AD2"
            opacity="0.55"
          />
          <text
            x="12"
            y="14.5"
            textAnchor="middle"
            fill="#fff"
            fontSize="6.8"
            fontWeight="800"
            fontFamily="sans-serif"
          >
            C++
          </text>
        </svg>
      );

    case 'nestjs':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            d="M12 2.5c-4.5 1.8-7.5 6-7.5 10.6 0 4.6 3.5 8.4 7.5 8.4s7.5-3.8 7.5-8.4C19.5 8.5 16.5 4.3 12 2.5z"
            fill="#E0234E"
            fillOpacity="0.16"
            stroke="#E0234E"
            strokeWidth="1.7"
          />
          <path
            d="M9 15.5V9l6 6.5V9"
            stroke="#E0234E"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'express':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="2.5" y="4.5" width="19" height="15" rx="4" fill="#18181B" />
          <text
            x="12"
            y="14.8"
            textAnchor="middle"
            fill="#fff"
            fontSize="7.6"
            fontWeight="700"
            fontFamily="sans-serif"
          >
            ex
          </text>
        </svg>
      );

    case 'django':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="2.5" y="2.5" width="19" height="19" rx="4" fill="#092E20" />
          <text
            x="12"
            y="15.4"
            textAnchor="middle"
            fill="#44B78B"
            fontSize="9"
            fontWeight="800"
            fontFamily="sans-serif"
          >
            dj
          </text>
        </svg>
      );

    case 'mongodb':
      // Authentic MongoDB green leaf
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            fill="#13AA52"
            d="M12 2.2c.4.8 4.6 5.2 4.6 10.6 0 4.3-2.6 7-4 8.2l-.6.8-.6-.8c-1.4-1.2-4-3.9-4-8.2C7.4 7.4 11.6 3 12 2.2z"
          />
          <path d="M12 5.2v15.4" stroke="#E8F5E9" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      );

    case 'postgresql':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="9.2" fill="#336791" fillOpacity="0.16" stroke="#336791" strokeWidth="1.6" />
          <path
            d="M8.5 9.5c0-1.7 1.6-3 3.5-3s3.5 1.3 3.5 3v4c0 2-1.4 3.5-3 3.5-.7 0-1.1-.4-1.1-1.1v-2.6"
            stroke="#336791"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          <circle cx="10.4" cy="10.3" r="0.8" fill="#336791" />
          <circle cx="13.6" cy="10.3" r="0.8" fill="#336791" />
        </svg>
      );

    case 'mysql':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <ellipse cx="12" cy="12" rx="9.5" ry="6.2" fill="#00758F" />
          <text
            x="12"
            y="14.3"
            textAnchor="middle"
            fill="#F29111"
            fontSize="6.6"
            fontWeight="800"
            fontFamily="sans-serif"
          >
            SQL
          </text>
        </svg>
      );

    case 'html':
      // Authentic HTML5 shield
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path fill="#E34F26" d="M3.5 2.5h17L19 18.5 12 21.5 5 18.5 3.5 2.5z" />
          <path fill="#EF652A" d="M12 4v15.8l5.6-2.3 1.2-13.5H12z" />
          <text
            x="12"
            y="14.6"
            textAnchor="middle"
            fill="#fff"
            fontSize="7.4"
            fontWeight="800"
            fontFamily="sans-serif"
          >
            5
          </text>
        </svg>
      );

    case 'css':
      // Authentic CSS3 shield
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path fill="#1572B6" d="M3.5 2.5h17L19 18.5 12 21.5 5 18.5 3.5 2.5z" />
          <path fill="#33A9DC" d="M12 4v15.8l5.6-2.3 1.2-13.5H12z" />
          <text
            x="12"
            y="14.6"
            textAnchor="middle"
            fill="#fff"
            fontSize="7.4"
            fontWeight="800"
            fontFamily="sans-serif"
          >
            3
          </text>
        </svg>
      );

    case 'bootstrap':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="2.5" y="2.5" width="19" height="19" rx="4.5" fill="#7952B3" />
          <text
            x="12"
            y="16.4"
            textAnchor="middle"
            fill="#fff"
            fontSize="11.5"
            fontWeight="700"
            fontFamily="sans-serif"
          >
            B
          </text>
        </svg>
      );

    case 'git':
      // Authentic Git diamond with branch nodes
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect
            x="12"
            y="2.2"
            width="13.8"
            height="13.8"
            rx="2.2"
            transform="rotate(45 12 2.2)"
            fill="#F05032"
          />
          <circle cx="9.8" cy="10.2" r="1.4" fill="#fff" />
          <circle cx="14.4" cy="11.8" r="1.4" fill="#fff" />
          <circle cx="12" cy="15.8" r="1.4" fill="#fff" />
          <path d="M9.8 10.2v5.6M9.8 10.2l4.6 1.6" stroke="#fff" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      );

    case 'docker':
      // Authentic Docker stacked containers whale silhouette
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="5" y="8" width="2.6" height="2.4" rx="0.4" fill="#2496ED" />
          <rect x="8.2" y="8" width="2.6" height="2.4" rx="0.4" fill="#2496ED" />
          <rect x="11.4" y="8" width="2.6" height="2.4" rx="0.4" fill="#2496ED" />
          <rect x="8.2" y="5" width="2.6" height="2.4" rx="0.4" fill="#2496ED" />
          <rect x="11.4" y="5" width="2.6" height="2.4" rx="0.4" fill="#2496ED" />
          <path
            d="M3 11.5h15.5c.7-.6 1.7-.9 2.5-.6-.2 1.2-.8 2.1-1.7 2.5-.6 3.5-3.4 6.1-7.8 6.1-5 0-8.5-2.6-8.5-8z"
            fill="#2496ED"
          />
        </svg>
      );

    case 'linux':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" fill="#1F2937" />
          <ellipse cx="12" cy="14" rx="4.5" ry="5" fill="#F8FAFC" />
          <circle cx="10.4" cy="9.2" r="1.2" fill="#F8FAFC" />
          <circle cx="13.6" cy="9.2" r="1.2" fill="#F8FAFC" />
          <circle cx="10.6" cy="9.3" r="0.55" fill="#0B0F19" />
          <circle cx="13.4" cy="9.3" r="0.55" fill="#0B0F19" />
          <path d="M10.4 11.2L12 12.6l1.6-1.4z" fill="#F59E0B" />
        </svg>
      );

    case 'postman':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" fill="#FF6C37" />
          <path
            d="M16.5 7.5l-9.2 3.8 3.6 1.5 1.5 3.6 4.1-8.9z"
            fill="none"
            stroke="#fff"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path d="M16.5 7.5l-5.6 5.3" stroke="#fff" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );

    case 'solidity':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path fill="#363636" d="M15.2 2.5l-3.4 6H5.2l3.4-6h6.6z" />
          <path fill="#6C6C6C" d="M11.8 8.5l3.4-6 3.6 6h-7z" />
          <path fill="#363636" d="M8.8 21.5l3.4-6h6.6l-3.4 6H8.8z" />
          <path fill="#6C6C6C" d="M12.2 15.5l-3.4 6-3.6-6h7z" />
        </svg>
      );

    case 'web3':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M12 2.5L20 7v10l-8 4.5L4 17V7l8-4.5z"
            fill="#F16822"
            fillOpacity="0.16"
            stroke="#F16822"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path d="M4 7l8 4.5L20 7M12 11.5V21.5" stroke="#F16822" strokeWidth="1.5" />
        </svg>
      );

    case 'ethereum':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path fill="#627EEA" d="M12 2L5.5 12.2L12 16L18.5 12.2L12 2Z" />
          <path fill="#8C9EFF" d="M12 2v14l6.5-3.8L12 2Z" opacity="0.65" />
          <path fill="#454A75" d="M12 17.5L5.5 13.7L12 22L18.5 13.7L12 17.5Z" />
        </svg>
      );

    case 'rest':
      return <Globe className="h-6 w-6 text-[#1C2BFF]" aria-hidden="true" />;

    case 'jwt':
      return <Lock className="h-6 w-6 text-[#0EA5E9]" aria-hidden="true" />;

    case 'dsa':
      return <Braces className="h-6 w-6 text-[#0EA5E9]" aria-hidden="true" />;

    case 'system':
      return <Network className="h-6 w-6 text-[#6366F1]" aria-hidden="true" />;

    default:
      return <Database className="h-6 w-6 text-[#1C2BFF]" aria-hidden="true" />;
  }
};

/** Bordered light/dark tile wrapper matching the user's pasted RoleIcon / TechLogo card aesthetic */
export const TechIcon: React.FC<{ iconKey: TechSkillItem['iconKey'] }> = ({
  iconKey,
}) => {
  return (
    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#E3E8F2] bg-[#F5F7FC] dark:border-white/12 dark:bg-white/8 transition-transform group-hover:scale-105">
      <TechLogoMark iconKey={iconKey} className="h-7 w-7" />
    </div>
  );
};
