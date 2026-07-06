'use client';

import { usePathname } from 'next/navigation';

export default function SpineLabel() {
  const pathname = usePathname();
  
  // Format the pathname to a label
  const getLabel = () => {
    if (pathname === '/') return 'HOME';
    const path = pathname.split('/')[1];
    return path.toUpperCase();
  };

  return (
    <div className="fixed left-0 top-0 bottom-0 w-12 sm:w-16 flex flex-col items-center justify-between py-8 bg-near-black z-50 pointer-events-none">
      {/* The thin rust line */}
      <div className="w-[1px] bg-rust h-full absolute left-1/2 -translate-x-1/2"></div>
      
      {/* The label container that masks the line */}
      <div className="relative bg-near-black py-4 mt-auto mb-32 z-10">
        <h2 
          className="font-mono text-rust text-xs sm:text-sm tracking-[0.3em] font-medium whitespace-nowrap"
          style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
        >
          {getLabel()}
        </h2>
      </div>
    </div>
  );
}
