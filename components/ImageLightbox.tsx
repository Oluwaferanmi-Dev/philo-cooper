'use client';

import { useEffect } from 'react';
import Image from 'next/image';
import type { Photo } from '@/data/photos';

interface ImageLightboxProps {
  photo: Photo | null;
  onClose: () => void;
}

export default function ImageLightbox({ photo, onClose }: ImageLightboxProps) {
  // Handle escape key to close
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!photo) return null;

  return (
    <div 
      className="fixed inset-0 z-[100] bg-near-black/95 flex flex-col items-center justify-center p-4 sm:p-8 cursor-zoom-out backdrop-blur-sm transition-opacity duration-300"
      onClick={onClose}
    >
      <div className="relative w-full max-w-5xl h-[85vh] sm:h-[90vh]">
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          className="object-contain"
          sizes="100vw"
          priority
        />
      </div>
      
      <div className="absolute bottom-6 sm:bottom-10 left-1/2 -translate-x-1/2 text-center" onClick={(e) => e.stopPropagation()}>
        <p className="font-mono text-mid-gray text-xs sm:text-sm">
          {photo.brand ? `${photo.brand} — ` : ''}{photo.alt}
        </p>
      </div>

      <button 
        onClick={onClose}
        className="absolute top-6 right-6 sm:top-10 sm:right-10 text-mid-gray hover:text-off-white transition-colors p-2"
        aria-label="Close"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <line x1="18" y1="6" x2="6" y2="18"></line>
          <line x1="6" y1="6" x2="18" y2="18"></line>
        </svg>
      </button>
    </div>
  );
}
