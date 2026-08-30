'use client';

import React from 'react';

interface PracticeAreaIllustrationProps {
  areaId: string;
  className?: string;
}

export function PracticeAreaIllustration({ areaId, className = '' }: PracticeAreaIllustrationProps) {
  const illustrations: Record<string, React.ReactNode> = {
    'civil-property': (
      <svg viewBox="0 0 500 380" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Background gradient */}
        <rect width="500" height="380" rx="20" fill="url(#civil-bg)"/>
        {/* Floor */}
        <ellipse cx="250" cy="340" rx="200" ry="20" fill="#7F1D1D" fillOpacity="0.08"/>
        {/* Courthouse building */}
        <rect x="150" y="140" width="200" height="180" rx="2" fill="white" stroke="#B91C1C" strokeWidth="1.5"/>
        {/* Pillars */}
        <rect x="170" y="160" width="14" height="140" rx="7" fill="#FEF2F2" stroke="#B91C1C" strokeWidth="1"/>
        <rect x="205" y="160" width="14" height="140" rx="7" fill="#FEF2F2" stroke="#B91C1C" strokeWidth="1"/>
        <rect x="280" y="160" width="14" height="140" rx="7" fill="#FEF2F2" stroke="#B91C1C" strokeWidth="1"/>
        <rect x="315" y="160" width="14" height="140" rx="7" fill="#FEF2F2" stroke="#B91C1C" strokeWidth="1"/>
        {/* Pediment/roof triangle */}
        <path d="M140 142 L250 80 L360 142" fill="white" stroke="#B91C1C" strokeWidth="2"/>
        <path d="M160 140 L250 90 L340 140" fill="#FEF2F2" stroke="none"/>
        {/* Justice symbol in pediment */}
        <circle cx="250" cy="115" r="14" fill="white" stroke="#B91C1C" strokeWidth="1.5"/>
        <path d="M244 115 L256 115 M250 108 L250 122" stroke="#B91C1C" strokeWidth="1.5" strokeLinecap="round"/>
        {/* Doors */}
        <rect x="225" y="250" width="50" height="70" rx="25" fill="#7F1D1D" fillOpacity="0.15" stroke="#B91C1C" strokeWidth="1.5"/>
        <circle cx="255" cy="290" r="3" fill="#B91C1C"/>
        {/* Property deed document - floating right */}
        <g transform="rotate(-5, 400, 100)">
          <rect x="370" y="80" width="90" height="120" rx="6" fill="white" stroke="#B91C1C" strokeWidth="1.5" filter="url(#shadow1)"/>
          <rect x="382" y="95" width="66" height="8" rx="2" fill="#B91C1C" fillOpacity="0.15"/>
          <rect x="382" y="110" width="66" height="4" rx="2" fill="#E5E7EB"/>
          <rect x="382" y="120" width="50" height="4" rx="2" fill="#E5E7EB"/>
          <rect x="382" y="130" width="60" height="4" rx="2" fill="#E5E7EB"/>
          <rect x="382" y="140" width="45" height="4" rx="2" fill="#E5E7EB"/>
          <rect x="382" y="155" width="40" height="20" rx="3" fill="#FEF2F2" stroke="#B91C1C" strokeWidth="0.8"/>
          <text x="402" y="168" fontSize="7" fill="#B91C1C" fontWeight="bold" textAnchor="middle">DEED</text>
          <circle cx="430" cy="175" r="10" fill="none" stroke="#B91C1C" strokeWidth="1" strokeDasharray="2 1"/>
        </g>
        {/* Key - floating left */}
        <g transform="translate(40, 150)">
          <circle cx="35" cy="30" r="18" fill="white" stroke="#7F1D1D" strokeWidth="2" filter="url(#shadow1)"/>
          <circle cx="35" cy="30" r="10" fill="none" stroke="#7F1D1D" strokeWidth="1.5"/>
          <path d="M35 48 L35 90 L28 97 M35 75 L28 82" stroke="#7F1D1D" strokeWidth="2.5" strokeLinecap="round"/>
        </g>
        {/* Coins/Money */}
        <g transform="translate(60, 270)">
          <ellipse cx="30" cy="30" rx="22" ry="7" fill="#B91C1C" fillOpacity="0.1" stroke="#B91C1C" strokeWidth="1"/>
          <ellipse cx="30" cy="24" rx="22" ry="7" fill="#B91C1C" fillOpacity="0.07" stroke="#B91C1C" strokeWidth="1"/>
          <ellipse cx="30" cy="18" rx="22" ry="7" fill="white" stroke="#B91C1C" strokeWidth="1"/>
          <text x="30" y="22" fontSize="9" fill="#B91C1C" fontWeight="bold" textAnchor="middle">₹</text>
        </g>
        <defs>
          <linearGradient id="civil-bg" x1="0" y1="0" x2="500" y2="380">
            <stop stopColor="#FAFAFA"/>
            <stop offset="1" stopColor="#FEF2F2"/>
          </linearGradient>
          <filter id="shadow1" x="-4" y="-4" width="108%" height="108%">
            <feDropShadow dx="0" dy="4" stdDeviation="6" floodColor="#000000" floodOpacity="0.08"/>
          </filter>
        </defs>
      </svg>
    ),
    'criminal': (
      <svg viewBox="0 0 500 380" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="500" height="380" rx="20" fill="url(#crim-bg)"/>
        <ellipse cx="250" cy="345" rx="180" ry="15" fill="#7F1D1D" fillOpacity="0.06"/>
        {/* Large gavel */}
        <g transform="translate(120, 80)">
          {/* Handle */}
          <rect x="120" y="100" width="140" height="14" rx="7" fill="#7F1D1D" transform="rotate(-35, 190, 107)"/>
          {/* Head */}
          <rect x="60" y="50" width="70" height="35" rx="6" fill="#B91C1C" transform="rotate(-35, 95, 67)"/>
          {/* Strike plate */}
          <ellipse cx="250" cy="200" rx="50" ry="12" fill="#7F1D1D" fillOpacity="0.15"/>
          <rect x="220" y="185" width="60" height="16" rx="4" fill="#FEF2F2" stroke="#B91C1C" strokeWidth="1.5"/>
        </g>
        {/* Shield */}
        <g transform="translate(320, 60)">
          <path d="M60 10 L110 30 L110 80 C110 115 85 140 60 150 C35 140 10 115 10 80 L10 30 Z" fill="white" stroke="#B91C1C" strokeWidth="2" filter="url(#crim-shadow)"/>
          <path d="M60 25 L100 40 L100 78 C100 105 80 125 60 133 C40 125 20 105 20 78 L20 40 Z" fill="#FEF2F2"/>
          <path d="M48 82 L56 90 L75 68" stroke="#B91C1C" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
        </g>
        {/* Scales of justice */}
        <g transform="translate(40, 120)">
          <line x1="60" y1="20" x2="60" y2="140" stroke="#7F1D1D" strokeWidth="2.5"/>
          <line x1="25" y1="40" x2="95" y2="40" stroke="#7F1D1D" strokeWidth="2.5"/>
          <circle cx="60" cy="20" r="8" fill="#B91C1C"/>
          {/* Left pan */}
          <line x1="25" y1="40" x2="15" y2="80" stroke="#7F1D1D" strokeWidth="1.5"/>
          <line x1="25" y1="40" x2="35" y2="80" stroke="#7F1D1D" strokeWidth="1.5"/>
          <path d="M10 80 Q25 90 40 80" stroke="#7F1D1D" strokeWidth="2" fill="#FEF2F2"/>
          {/* Right pan */}
          <line x1="95" y1="40" x2="85" y2="70" stroke="#7F1D1D" strokeWidth="1.5"/>
          <line x1="95" y1="40" x2="105" y2="70" stroke="#7F1D1D" strokeWidth="1.5"/>
          <path d="M80 70 Q95 80 110 70" stroke="#7F1D1D" strokeWidth="2" fill="#FEF2F2"/>
          {/* Base */}
          <rect x="45" y="140" width="30" height="8" rx="4" fill="#7F1D1D" fillOpacity="0.3"/>
        </g>
        {/* Book of law */}
        <g transform="translate(310, 220)">
          <rect x="10" y="10" width="100" height="75" rx="4" fill="#7F1D1D" filter="url(#crim-shadow)"/>
          <rect x="15" y="14" width="90" height="67" rx="3" fill="#B91C1C" fillOpacity="0.9"/>
          <rect x="58" y="10" width="4" height="75" fill="#7F1D1D" fillOpacity="0.3"/>
          <text x="60" y="50" fontSize="10" fill="white" fontWeight="bold" textAnchor="middle">IPC</text>
          <text x="60" y="64" fontSize="7" fill="white" fillOpacity="0.7" textAnchor="middle">CRIMINAL LAW</text>
        </g>
        <defs>
          <linearGradient id="crim-bg" x1="0" y1="0" x2="500" y2="380">
            <stop stopColor="#FAFAFA"/>
            <stop offset="1" stopColor="#FEF2F2"/>
          </linearGradient>
          <filter id="crim-shadow" x="-4" y="-2" width="110%" height="115%">
            <feDropShadow dx="0" dy="6" stdDeviation="8" floodColor="#000000" floodOpacity="0.1"/>
          </filter>
        </defs>
      </svg>
    ),
    'commercial': (
      <svg viewBox="0 0 500 380" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="500" height="380" rx="20" fill="url(#comm-bg)"/>
        <ellipse cx="250" cy="350" rx="200" ry="15" fill="#7F1D1D" fillOpacity="0.06"/>
        {/* Skyline buildings */}
        <rect x="80" y="130" width="60" height="210" rx="3" fill="white" stroke="#B91C1C" strokeWidth="1.2"/>
        <rect x="155" y="90" width="70" height="250" rx="3" fill="white" stroke="#B91C1C" strokeWidth="1.5"/>
        <rect x="240" y="110" width="55" height="230" rx="3" fill="#FEF2F2" stroke="#B91C1C" strokeWidth="1.2"/>
        <rect x="310" y="150" width="60" height="190" rx="3" fill="white" stroke="#7F1D1D" strokeWidth="1.2"/>
        {/* Windows - building 1 */}
        {[0,1,2,3,4,5,6].map(i => (
          <React.Fragment key={`b1-${i}`}>
            <rect x="90" y={145 + i * 27} width="12" height="10" rx="1" fill="#B91C1C" fillOpacity="0.08" stroke="#B91C1C" strokeWidth="0.5"/>
            <rect x="118" y={145 + i * 27} width="12" height="10" rx="1" fill="#B91C1C" fillOpacity="0.08" stroke="#B91C1C" strokeWidth="0.5"/>
          </React.Fragment>
        ))}
        {/* Windows - building 2 */}
        {[0,1,2,3,4,5,6,7].map(i => (
          <React.Fragment key={`b2-${i}`}>
            <rect x="165" y={105 + i * 27} width="15" height="12" rx="1" fill="#B91C1C" fillOpacity="0.06" stroke="#B91C1C" strokeWidth="0.5"/>
            <rect x="200" y={105 + i * 27} width="15" height="12" rx="1" fill="#B91C1C" fillOpacity="0.06" stroke="#B91C1C" strokeWidth="0.5"/>
          </React.Fragment>
        ))}
        {/* Handshake icon - floating */}
        <g transform="translate(360, 50)">
          <circle cx="50" cy="50" r="40" fill="white" stroke="#B91C1C" strokeWidth="2" filter="url(#comm-shadow)"/>
          <path d="M30 52 L38 45 L50 50 L62 44 L70 50" stroke="#B91C1C" strokeWidth="3" strokeLinecap="round" fill="none"/>
          <path d="M28 58 L33 52" stroke="#7F1D1D" strokeWidth="3" strokeLinecap="round"/>
          <path d="M72 56 L68 50" stroke="#7F1D1D" strokeWidth="3" strokeLinecap="round"/>
        </g>
        {/* Rising chart */}
        <g transform="translate(370, 200)">
          <rect x="0" y="0" width="100" height="80" rx="8" fill="white" stroke="#B91C1C" strokeWidth="1.2" filter="url(#comm-shadow)"/>
          <polyline points="15,60 35,45 55,50 75,25 90,30" stroke="#B91C1C" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
          <path d="M80 25 L90 30 L85 20" fill="#B91C1C" stroke="#B91C1C" strokeWidth="1"/>
          {[0,1,2,3].map(i => (
            <rect key={`bar-${i}`} x={15 + i * 22} y={65 - (i+1) * 8} width="12" height={(i+1) * 8 + 5} rx="2" fill="#B91C1C" fillOpacity={0.1 + i * 0.08}/>
          ))}
        </g>
        {/* Contract */}
        <g transform="translate(20, 60)">
          <rect x="0" y="0" width="55" height="70" rx="4" fill="white" stroke="#7F1D1D" strokeWidth="1.2" filter="url(#comm-shadow)"/>
          <rect x="8" y="10" width="38" height="5" rx="2" fill="#B91C1C" fillOpacity="0.2"/>
          <rect x="8" y="20" width="38" height="3" rx="1" fill="#E5E7EB"/>
          <rect x="8" y="28" width="30" height="3" rx="1" fill="#E5E7EB"/>
          <rect x="8" y="36" width="35" height="3" rx="1" fill="#E5E7EB"/>
          <path d="M15 52 Q22 48 30 54 Q38 58 42 52" stroke="#B91C1C" strokeWidth="1.5" fill="none"/>
        </g>
        <defs>
          <linearGradient id="comm-bg" x1="0" y1="0" x2="500" y2="380">
            <stop stopColor="#FAFAFA"/>
            <stop offset="1" stopColor="#FEF2F2"/>
          </linearGradient>
          <filter id="comm-shadow" x="-5%" y="-5%" width="115%" height="120%">
            <feDropShadow dx="0" dy="4" stdDeviation="6" floodColor="#000000" floodOpacity="0.08"/>
          </filter>
        </defs>
      </svg>
    ),
    'family': (
      <svg viewBox="0 0 500 380" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="500" height="380" rx="20" fill="url(#fam-bg)"/>
        {/* Large heart background */}
        <path d="M250 320 C170 270 60 220 60 140 C60 85 100 50 150 50 C190 50 225 75 250 105 C275 75 310 50 350 50 C400 50 440 85 440 140 C440 220 330 270 250 320Z" fill="#B91C1C" fillOpacity="0.04" stroke="#B91C1C" strokeWidth="1" strokeDasharray="4 4"/>
        {/* House */}
        <g transform="translate(180, 70)">
          <path d="M70 50 L0 100 L0 100 L140 100 Z" fill="white" stroke="#B91C1C" strokeWidth="2"/>
          <rect x="20" y="100" width="100" height="80" fill="white" stroke="#B91C1C" strokeWidth="1.5"/>
          <rect x="55" y="130" width="30" height="50" rx="2" fill="#B91C1C" fillOpacity="0.1" stroke="#B91C1C" strokeWidth="1"/>
          <rect x="30" y="110" width="20" height="20" rx="1" fill="#FEF2F2" stroke="#B91C1C" strokeWidth="0.8"/>
          <rect x="90" y="110" width="20" height="20" rx="1" fill="#FEF2F2" stroke="#B91C1C" strokeWidth="0.8"/>
          <circle cx="78" cy="158" r="2.5" fill="#B91C1C"/>
        </g>
        {/* Family - Parent 1 */}
        <g transform="translate(120, 210)">
          <circle cx="30" cy="20" r="18" fill="white" stroke="#7F1D1D" strokeWidth="2.5"/>
          <path d="M30 38 L30 85" stroke="#7F1D1D" strokeWidth="3" strokeLinecap="round"/>
          <path d="M30 50 L12 70" stroke="#7F1D1D" strokeWidth="2.5" strokeLinecap="round"/>
          <path d="M30 50 L48 70" stroke="#7F1D1D" strokeWidth="2.5" strokeLinecap="round"/>
          <path d="M30 85 L18 115" stroke="#7F1D1D" strokeWidth="2.5" strokeLinecap="round"/>
          <path d="M30 85 L42 115" stroke="#7F1D1D" strokeWidth="2.5" strokeLinecap="round"/>
        </g>
        {/* Family - Child */}
        <g transform="translate(220, 240)">
          <circle cx="25" cy="15" r="13" fill="white" stroke="#B91C1C" strokeWidth="2"/>
          <path d="M25 28 L25 62" stroke="#B91C1C" strokeWidth="2.5" strokeLinecap="round"/>
          <path d="M25 38 L14 52" stroke="#B91C1C" strokeWidth="2" strokeLinecap="round"/>
          <path d="M25 38 L36 52" stroke="#B91C1C" strokeWidth="2" strokeLinecap="round"/>
          <path d="M25 62 L17 82" stroke="#B91C1C" strokeWidth="2" strokeLinecap="round"/>
          <path d="M25 62 L33 82" stroke="#B91C1C" strokeWidth="2" strokeLinecap="round"/>
        </g>
        {/* Family - Parent 2 */}
        <g transform="translate(310, 210)">
          <circle cx="30" cy="20" r="18" fill="white" stroke="#B91C1C" strokeWidth="2.5"/>
          <path d="M30 38 L30 85" stroke="#B91C1C" strokeWidth="3" strokeLinecap="round"/>
          <path d="M30 50 L12 70" stroke="#B91C1C" strokeWidth="2.5" strokeLinecap="round"/>
          <path d="M30 50 L48 70" stroke="#B91C1C" strokeWidth="2.5" strokeLinecap="round"/>
          <path d="M30 85 L18 115" stroke="#B91C1C" strokeWidth="2.5" strokeLinecap="round"/>
          <path d="M30 85 L42 115" stroke="#B91C1C" strokeWidth="2.5" strokeLinecap="round"/>
        </g>
        {/* Heart between parents */}
        <path d="M250 225 C245 220 238 218 235 222 C232 226 235 232 250 240 C265 232 268 226 265 222 C262 218 255 220 250 225Z" fill="#B91C1C"/>
        {/* Legal rings */}
        <circle cx="70" cy="120" r="20" fill="none" stroke="#B91C1C" strokeWidth="2"/>
        <circle cx="85" cy="120" r="20" fill="none" stroke="#7F1D1D" strokeWidth="2"/>
        <defs>
          <linearGradient id="fam-bg" x1="0" y1="0" x2="500" y2="380">
            <stop stopColor="#FAFAFA"/>
            <stop offset="1" stopColor="#FEF2F2"/>
          </linearGradient>
        </defs>
      </svg>
    ),
    'labour': (
      <svg viewBox="0 0 500 380" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="500" height="380" rx="20" fill="url(#lab-bg)"/>
        <ellipse cx="250" cy="350" rx="190" ry="14" fill="#7F1D1D" fillOpacity="0.06"/>
        {/* Large briefcase - center */}
        <g transform="translate(150, 100)">
          <rect x="0" y="40" width="200" height="140" rx="12" fill="white" stroke="#B91C1C" strokeWidth="2.5" filter="url(#lab-shadow)"/>
          <rect x="60" y="20" width="80" height="30" rx="6" fill="white" stroke="#B91C1C" strokeWidth="2"/>
          <path d="M0 80 L200 80" stroke="#B91C1C" strokeWidth="1.5"/>
          <rect x="85" y="70" width="30" height="20" rx="5" fill="#B91C1C"/>
          <circle cx="100" cy="80" r="4" fill="white"/>
          {/* Belt */}
          <rect x="0" y="100" width="200" height="4" fill="#B91C1C" fillOpacity="0.1"/>
        </g>
        {/* Hard hat - top left */}
        <g transform="translate(30, 50)">
          <path d="M20 70 C20 40 40 20 70 20 C100 20 120 40 120 70" stroke="#B91C1C" strokeWidth="2.5" fill="white" filter="url(#lab-shadow)"/>
          <rect x="10" y="68" width="120" height="12" rx="6" fill="#B91C1C" fillOpacity="0.2" stroke="#B91C1C" strokeWidth="1.5"/>
          <path d="M70 20 L70 68" stroke="#B91C1C" strokeWidth="1.5"/>
        </g>
        {/* Workers */}
        <g transform="translate(50, 260)">
          <circle cx="25" cy="15" r="14" fill="white" stroke="#7F1D1D" strokeWidth="2"/>
          <rect x="12" y="32" width="26" height="40" rx="5" fill="#FEF2F2" stroke="#7F1D1D" strokeWidth="1.5"/>
        </g>
        <g transform="translate(100, 260)">
          <circle cx="25" cy="15" r="14" fill="white" stroke="#B91C1C" strokeWidth="2"/>
          <rect x="12" y="32" width="26" height="40" rx="5" fill="#FEF2F2" stroke="#B91C1C" strokeWidth="1.5"/>
        </g>
        <g transform="translate(150, 260)">
          <circle cx="25" cy="15" r="14" fill="white" stroke="#7F1D1D" strokeWidth="2"/>
          <rect x="12" y="32" width="26" height="40" rx="5" fill="#FEF2F2" stroke="#7F1D1D" strokeWidth="1.5"/>
        </g>
        {/* Gear */}
        <g transform="translate(380, 80)">
          <circle cx="40" cy="40" r="30" fill="white" stroke="#B91C1C" strokeWidth="2" filter="url(#lab-shadow)"/>
          <circle cx="40" cy="40" r="12" fill="none" stroke="#B91C1C" strokeWidth="2"/>
          {[0,45,90,135,180,225,270,315].map((angle, i) => {
            const rad = (angle * Math.PI) / 180;
            return <rect key={i} x={40 + 22 * Math.cos(rad) - 4} y={40 + 22 * Math.sin(rad) - 4} width="8" height="8" rx="2" fill="#B91C1C" fillOpacity="0.7" transform={`rotate(${angle}, ${40 + 22 * Math.cos(rad)}, ${40 + 22 * Math.sin(rad)})`}/>;
          })}
        </g>
        {/* Contract document */}
        <g transform="translate(380, 220)">
          <rect x="0" y="0" width="80" height="100" rx="6" fill="white" stroke="#B91C1C" strokeWidth="1.5" filter="url(#lab-shadow)"/>
          <rect x="12" y="15" width="56" height="6" rx="2" fill="#B91C1C" fillOpacity="0.2"/>
          <rect x="12" y="28" width="56" height="3" rx="1" fill="#E5E7EB"/>
          <rect x="12" y="36" width="45" height="3" rx="1" fill="#E5E7EB"/>
          <rect x="12" y="44" width="50" height="3" rx="1" fill="#E5E7EB"/>
          <rect x="12" y="52" width="40" height="3" rx="1" fill="#E5E7EB"/>
          <path d="M20 72 Q35 65 50 74 Q60 80 68 72" stroke="#B91C1C" strokeWidth="1.5" fill="none"/>
          <text x="40" y="92" fontSize="7" fill="#B91C1C" fontWeight="bold" textAnchor="middle">CONTRACT</text>
        </g>
        <defs>
          <linearGradient id="lab-bg" x1="0" y1="0" x2="500" y2="380">
            <stop stopColor="#FAFAFA"/>
            <stop offset="1" stopColor="#FEF2F2"/>
          </linearGradient>
          <filter id="lab-shadow" x="-5%" y="-5%" width="115%" height="120%">
            <feDropShadow dx="0" dy="4" stdDeviation="6" floodColor="#000000" floodOpacity="0.08"/>
          </filter>
        </defs>
      </svg>
    ),
    'tax': (
      <svg viewBox="0 0 500 380" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="500" height="380" rx="20" fill="url(#tax-bg)"/>
        {/* Calculator - center piece */}
        <g transform="translate(160, 40)">
          <rect x="0" y="0" width="180" height="280" rx="14" fill="white" stroke="#B91C1C" strokeWidth="2.5" filter="url(#tax-shadow)"/>
          <rect x="15" y="20" width="150" height="55" rx="6" fill="#1F2937" fillOpacity="0.04" stroke="#B91C1C" strokeWidth="1"/>
          <text x="145" y="55" fontSize="22" fill="#B91C1C" fontWeight="bold" textAnchor="end" fontFamily="monospace">₹ 0.00</text>
          {/* Buttons grid */}
          {[0,1,2,3,4].map(row => [0,1,2,3].map(col => (
            <rect key={`${row}-${col}`} x={18 + col * 40} y={90 + row * 38} width="32" height="28" rx="6"
              fill={col === 3 ? '#B91C1C' : row === 4 && col < 2 ? '#FEF2F2' : 'white'}
              fillOpacity={col === 3 ? 0.1 : 1}
              stroke={col === 3 ? '#B91C1C' : '#E5E7EB'}
              strokeWidth="1.2"/>
          )))}
          <text x="34" y="109" fontSize="11" fill="#1F2937" textAnchor="middle" fontWeight="600">7</text>
          <text x="74" y="109" fontSize="11" fill="#1F2937" textAnchor="middle" fontWeight="600">8</text>
          <text x="114" y="109" fontSize="11" fill="#1F2937" textAnchor="middle" fontWeight="600">9</text>
          <text x="154" y="109" fontSize="11" fill="#B91C1C" textAnchor="middle" fontWeight="700">÷</text>
          <text x="34" y="147" fontSize="11" fill="#1F2937" textAnchor="middle" fontWeight="600">4</text>
          <text x="74" y="147" fontSize="11" fill="#1F2937" textAnchor="middle" fontWeight="600">5</text>
          <text x="114" y="147" fontSize="11" fill="#1F2937" textAnchor="middle" fontWeight="600">6</text>
          <text x="154" y="147" fontSize="11" fill="#B91C1C" textAnchor="middle" fontWeight="700">×</text>
          <text x="34" y="185" fontSize="11" fill="#1F2937" textAnchor="middle" fontWeight="600">1</text>
          <text x="74" y="185" fontSize="11" fill="#1F2937" textAnchor="middle" fontWeight="600">2</text>
          <text x="114" y="185" fontSize="11" fill="#1F2937" textAnchor="middle" fontWeight="600">3</text>
          <text x="154" y="185" fontSize="11" fill="#B91C1C" textAnchor="middle" fontWeight="700">−</text>
          <text x="34" y="223" fontSize="11" fill="#1F2937" textAnchor="middle" fontWeight="600">%</text>
          <text x="74" y="223" fontSize="11" fill="#1F2937" textAnchor="middle" fontWeight="600">0</text>
          <text x="114" y="223" fontSize="11" fill="#1F2937" textAnchor="middle" fontWeight="600">.</text>
          <text x="154" y="223" fontSize="11" fill="#B91C1C" textAnchor="middle" fontWeight="700">+</text>
          <rect x="18" y={90 + 4 * 38} width="72" height="28" rx="6" fill="#FEF2F2" stroke="#B91C1C" strokeWidth="1"/>
          <text x="54" y={90 + 4 * 38 + 18} fontSize="9" fill="#B91C1C" textAnchor="middle" fontWeight="700">GST</text>
          <rect x="98" y={90 + 4 * 38} width="72" height="28" rx="6" fill="#B91C1C" stroke="#B91C1C" strokeWidth="1"/>
          <text x="134" y={90 + 4 * 38 + 18} fontSize="10" fill="white" textAnchor="middle" fontWeight="700">=</text>
        </g>
        {/* Coins stack - left */}
        <g transform="translate(40, 180)">
          {[0,1,2,3,4].map(i => (
            <ellipse key={i} cx="40" cy={80 - i * 12} rx="35" ry="10" fill={i === 4 ? 'white' : '#B91C1C'} fillOpacity={i === 4 ? 1 : 0.05 + i * 0.04} stroke="#B91C1C" strokeWidth="1.2"/>
          ))}
          <text x="40" y="34" fontSize="14" fill="#B91C1C" fontWeight="bold" textAnchor="middle">₹</text>
        </g>
        {/* Growth arrow */}
        <g transform="translate(380, 100)">
          <rect x="0" y="0" width="90" height="70" rx="8" fill="white" stroke="#B91C1C" strokeWidth="1.2" filter="url(#tax-shadow)"/>
          <polyline points="15,55 30,40 50,48 75,20" stroke="#B91C1C" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
          <path d="M68 20 L78 18 L74 28" fill="#B91C1C"/>
        </g>
        <defs>
          <linearGradient id="tax-bg" x1="0" y1="0" x2="500" y2="380">
            <stop stopColor="#FAFAFA"/>
            <stop offset="1" stopColor="#FEF2F2"/>
          </linearGradient>
          <filter id="tax-shadow" x="-5%" y="-3%" width="112%" height="115%">
            <feDropShadow dx="0" dy="5" stdDeviation="7" floodColor="#000000" floodOpacity="0.08"/>
          </filter>
        </defs>
      </svg>
    ),
    'ip': (
      <svg viewBox="0 0 500 380" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="500" height="380" rx="20" fill="url(#ip-bg)"/>
        {/* Lightbulb - central */}
        <g transform="translate(170, 30)">
          <path d="M80 0 C40 0 10 35 10 75 C10 105 30 125 50 140 L50 170 L110 170 L110 140 C130 125 150 105 150 75 C150 35 120 0 80 0Z" fill="white" stroke="#B91C1C" strokeWidth="2.5" filter="url(#ip-shadow)"/>
          <rect x="50" y="175" width="60" height="8" rx="4" fill="#B91C1C" fillOpacity="0.2" stroke="#B91C1C" strokeWidth="1"/>
          <rect x="55" y="188" width="50" height="8" rx="4" fill="#B91C1C" fillOpacity="0.15" stroke="#B91C1C" strokeWidth="1"/>
          <rect x="60" y="201" width="40" height="6" rx="3" fill="#B91C1C" fillOpacity="0.1" stroke="#B91C1C" strokeWidth="1"/>
          {/* Filament glow */}
          <path d="M65 100 Q75 75 80 100 Q85 125 95 100" stroke="#B91C1C" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
          <circle cx="80" cy="90" r="20" fill="#B91C1C" fillOpacity="0.05"/>
          {/* Rays */}
          <line x1="80" y1="-15" x2="80" y2="-5" stroke="#B91C1C" strokeWidth="2.5" strokeLinecap="round"/>
          <line x1="125" y1="-5" x2="120" y2="5" stroke="#B91C1C" strokeWidth="2.5" strokeLinecap="round"/>
          <line x1="35" y1="-5" x2="40" y2="5" stroke="#B91C1C" strokeWidth="2.5" strokeLinecap="round"/>
          <line x1="155" y1="35" x2="148" y2="40" stroke="#B91C1C" strokeWidth="2" strokeLinecap="round"/>
          <line x1="5" y1="35" x2="12" y2="40" stroke="#B91C1C" strokeWidth="2" strokeLinecap="round"/>
        </g>
        {/* TM Badge */}
        <g transform="translate(30, 100)">
          <circle cx="40" cy="40" r="35" fill="white" stroke="#7F1D1D" strokeWidth="2.5" filter="url(#ip-shadow)"/>
          <text x="40" y="48" fontSize="22" fill="#7F1D1D" fontWeight="bold" textAnchor="middle">TM</text>
        </g>
        {/* Copyright Badge */}
        <g transform="translate(390, 100)">
          <circle cx="40" cy="40" r="35" fill="white" stroke="#B91C1C" strokeWidth="2.5" filter="url(#ip-shadow)"/>
          <text x="40" y="50" fontSize="28" fill="#B91C1C" fontWeight="bold" textAnchor="middle">©</text>
        </g>
        {/* Patent document */}
        <g transform="translate(50, 240)">
          <rect x="0" y="0" width="100" height="80" rx="6" fill="white" stroke="#7F1D1D" strokeWidth="1.5" filter="url(#ip-shadow)"/>
          <rect x="12" y="12" width="76" height="10" rx="2" fill="#7F1D1D" fillOpacity="0.1"/>
          <text x="50" y="20" fontSize="8" fill="#7F1D1D" fontWeight="bold" textAnchor="middle">PATENT GRANTED</text>
          <rect x="12" y="30" width="76" height="3" rx="1" fill="#E5E7EB"/>
          <rect x="12" y="38" width="60" height="3" rx="1" fill="#E5E7EB"/>
          <rect x="12" y="46" width="70" height="3" rx="1" fill="#E5E7EB"/>
          <circle cx="50" cy="65" r="10" fill="none" stroke="#B91C1C" strokeWidth="1.5"/>
          <path d="M47 65 L49 67 L54 62" stroke="#B91C1C" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </g>
        {/* Lock */}
        <g transform="translate(370, 250)">
          <rect x="10" y="30" width="50" height="40" rx="6" fill="white" stroke="#B91C1C" strokeWidth="2" filter="url(#ip-shadow)"/>
          <path d="M22 30 L22 20 C22 8 28 2 35 2 C42 2 48 8 48 20 L48 30" stroke="#B91C1C" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
          <circle cx="35" cy="50" r="5" fill="#B91C1C"/>
          <rect x="33" y="53" width="4" height="8" rx="2" fill="#B91C1C"/>
        </g>
        <defs>
          <linearGradient id="ip-bg" x1="0" y1="0" x2="500" y2="380">
            <stop stopColor="#FAFAFA"/>
            <stop offset="1" stopColor="#FEF2F2"/>
          </linearGradient>
          <filter id="ip-shadow" x="-5%" y="-3%" width="112%" height="115%">
            <feDropShadow dx="0" dy="4" stdDeviation="6" floodColor="#000000" floodOpacity="0.08"/>
          </filter>
        </defs>
      </svg>
    ),
    'adr': (
      <svg viewBox="0 0 500 380" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="500" height="380" rx="20" fill="url(#adr-bg)"/>
        {/* Two people shaking hands - center */}
        {/* Person Left */}
        <g transform="translate(100, 80)">
          <circle cx="50" cy="30" r="25" fill="white" stroke="#7F1D1D" strokeWidth="2.5" filter="url(#adr-shadow)"/>
          <rect x="30" y="60" width="40" height="65" rx="8" fill="white" stroke="#7F1D1D" strokeWidth="2"/>
          <path d="M70 90 L120 110" stroke="#7F1D1D" strokeWidth="3" strokeLinecap="round"/>
        </g>
        {/* Person Right */}
        <g transform="translate(280, 80)">
          <circle cx="50" cy="30" r="25" fill="white" stroke="#B91C1C" strokeWidth="2.5" filter="url(#adr-shadow)"/>
          <rect x="30" y="60" width="40" height="65" rx="8" fill="white" stroke="#B91C1C" strokeWidth="2"/>
          <path d="M30 90 L-20 110" stroke="#B91C1C" strokeWidth="3" strokeLinecap="round"/>
        </g>
        {/* Handshake - center */}
        <g transform="translate(190, 145)">
          <circle cx="60" cy="35" r="40" fill="white" stroke="#B91C1C" strokeWidth="2" filter="url(#adr-shadow)"/>
          <path d="M35 38 L45 30 L55 35 L65 28 L75 34 L85 30" stroke="#B91C1C" strokeWidth="3.5" strokeLinecap="round" fill="none"/>
          <path d="M32 44 L38 37" stroke="#7F1D1D" strokeWidth="3" strokeLinecap="round"/>
          <path d="M88 42 L83 35" stroke="#7F1D1D" strokeWidth="3" strokeLinecap="round"/>
        </g>
        {/* Agreement document */}
        <g transform="translate(170, 240)">
          <rect x="0" y="0" width="160" height="100" rx="8" fill="white" stroke="#B91C1C" strokeWidth="2" filter="url(#adr-shadow)"/>
          <rect x="15" y="15" width="130" height="10" rx="3" fill="#B91C1C" fillOpacity="0.1"/>
          <text x="80" y="23" fontSize="8" fill="#B91C1C" fontWeight="bold" textAnchor="middle">SETTLEMENT AGREEMENT</text>
          <rect x="15" y="32" width="130" height="3" rx="1" fill="#E5E7EB"/>
          <rect x="15" y="40" width="100" height="3" rx="1" fill="#E5E7EB"/>
          <rect x="15" y="48" width="115" height="3" rx="1" fill="#E5E7EB"/>
          <rect x="15" y="56" width="90" height="3" rx="1" fill="#E5E7EB"/>
          {/* Signatures */}
          <path d="M25 78 Q40 70 55 80" stroke="#7F1D1D" strokeWidth="1.5" fill="none"/>
          <path d="M100 78 Q115 70 130 80" stroke="#B91C1C" strokeWidth="1.5" fill="none"/>
          <line x1="20" y1="85" x2="65" y2="85" stroke="#E5E7EB" strokeWidth="1"/>
          <line x1="95" y1="85" x2="140" y2="85" stroke="#E5E7EB" strokeWidth="1"/>
        </g>
        {/* Olive branch left */}
        <g transform="translate(40, 200)">
          <path d="M40 0 Q30 20 20 40 Q10 60 15 80" stroke="#B91C1C" strokeWidth="1.5" fill="none"/>
          {[0,1,2,3].map(i => (
            <ellipse key={i} cx={35 - i * 5} cy={10 + i * 18} rx="8" ry="5" fill="#B91C1C" fillOpacity="0.1" stroke="#B91C1C" strokeWidth="0.8" transform={`rotate(-20, ${35 - i * 5}, ${10 + i * 18})`}/>
          ))}
        </g>
        {/* Checkmark badge */}
        <g transform="translate(400, 50)">
          <circle cx="30" cy="30" r="28" fill="white" stroke="#B91C1C" strokeWidth="2" filter="url(#adr-shadow)"/>
          <path d="M18 30 L26 38 L42 22" stroke="#B91C1C" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"/>
        </g>
        <defs>
          <linearGradient id="adr-bg" x1="0" y1="0" x2="500" y2="380">
            <stop stopColor="#FAFAFA"/>
            <stop offset="1" stopColor="#FEF2F2"/>
          </linearGradient>
          <filter id="adr-shadow" x="-5%" y="-3%" width="112%" height="115%">
            <feDropShadow dx="0" dy="4" stdDeviation="6" floodColor="#000000" floodOpacity="0.08"/>
          </filter>
        </defs>
      </svg>
    ),
  };

  return (
    <div className={`relative ${className}`}>
      {illustrations[areaId] || null}
    </div>
  );
}
