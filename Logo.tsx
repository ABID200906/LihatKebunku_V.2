import React from 'react';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showText?: boolean;
}

export default function Logo({ size = 'md', showText = true }: LogoProps) {
  const sizeClasses = {
    sm: 'h-8 w-8',
    md: 'h-10 w-10',
    lg: 'h-16 w-16',
    xl: 'h-24 w-24',
  };

  const textSizes = {
    sm: 'text-base font-bold',
    md: 'text-xl font-extrabold',
    lg: 'text-2xl font-black',
    xl: 'text-3xl font-black',
  };

  return (
    <div className="flex items-center gap-3">
      {/* Container holding the logo SVG */}
      <div className={`relative flex items-center justify-center ${sizeClasses[size]} transition-transform duration-300 hover:scale-105`}>
        <svg
          viewBox="0 0 100 100"
          className="w-full h-full drop-shadow-sm"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Two-leaf green plant growing out of the top (vertical stem and leaves above y=20) */}
          <path
            d="M 50,22 Q 40,8 30,12 Q 35,22 50,22 Z"
            fill="#34d399" /* emerald-400 */
            className="animate-pulse"
          />
          <path
            d="M 50,22 Q 60,8 70,12 Q 65,22 50,22 Z"
            fill="#10b981" /* emerald-500 */
          />
          {/* Small stem connecting the container to leaves */}
          <path
            d="M 50,20 L 50,28"
            stroke="#059669" /* emerald-600 */
            strokeWidth="4"
            strokeLinecap="round"
          />

          {/* Dark green square container (y=25 to y=95) with fully rounded corners inside SVG */}
          <rect
            x="15"
            y="25"
            width="70"
            height="70"
            rx="18"
            fill="#064e3b" /* emerald-900 */
          />

          {/* White fish inside the container (around center y=60) */}
          {/* Fish body: head on right, tail on left */}
          <path
            d="M 33,60 C 40,50 63,50 71,60 C 63,70 40,70 33,60 Z"
            fill="#ffffff"
          />
          {/* Fish tail */}
          <path
            d="M 33,60 L 23,52 C 25,58 25,62 23,68 Z"
            fill="#ffffff"
          />
          {/* Fish Eye */}
          <circle cx="64" cy="58" r="2.5" fill="#064e3b" />
          
          {/* Tiny bubbles rising inside container */}
          <circle cx="75" cy="40" r="2" fill="#ffffff" opacity="0.6" />
          <circle cx="71" cy="35" r="1.5" fill="#ffffff" opacity="0.4" />
        </svg>
      </div>

      {showText && (
        <div className="flex flex-col select-none">
          <span className={`${textSizes[size]} tracking-tight text-emerald-900 font-black`}>
            Lihat<span className="text-emerald-600">Kebunku</span>
          </span>
          {size !== 'sm' && (
            <span className="text-[10px] uppercase tracking-widest text-emerald-600 font-semibold leading-none">
              Aquaponics & Garden IoT
            </span>
          )}
        </div>
      )}
    </div>
  );
}
