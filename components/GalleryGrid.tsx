'use client';

import { useState } from 'react';
import Image from 'next/image';
import type { Photo } from '@/data/photos';
import ImageLightbox from './ImageLightbox';

interface GalleryGridProps {
  photos: Photo[];
}

export default function GalleryGrid({ photos }: GalleryGridProps) {
  const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null);

  return (
    <>
      <div className="w-full max-w-6xl mx-auto columns-1 md:columns-2 xl:columns-3 gap-4 sm:gap-8 space-y-4 sm:space-y-8 pb-20">
        {photos.map((photo, index) => (
          <div 
            key={index}
            className="relative group overflow-hidden break-inside-avoid cursor-zoom-in"
            onClick={() => setSelectedPhoto(photo)}
          >
            {/* 
              We use a trick for masonry: intrinsic aspect ratio images.
              Using Next.js Image with layout='responsive' or width/height.
              Since we want a fluid masonry grid, we'll use a wrapper with styling 
              and an image with relative sizing.
            */}
            <Image
              src={photo.src}
              alt={photo.alt}
              width={800}
              height={1200}
              className="w-full h-auto object-cover transition-transform duration-700 ease-in-out group-hover:scale-105 opacity-90 group-hover:opacity-100"
              sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
            />
            
            <div className="absolute inset-0 bg-near-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
            
            {photo.brand && (
              <div className="absolute bottom-0 left-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none translate-y-2 group-hover:translate-y-0">
                <span className="font-mono text-xs text-off-white bg-near-black/80 px-2 py-1 uppercase tracking-wider backdrop-blur-sm">
                  {photo.brand}
                </span>
              </div>
            )}
          </div>
        ))}
      </div>

      <ImageLightbox 
        photo={selectedPhoto} 
        onClose={() => setSelectedPhoto(null)} 
      />
    </>
  );
}
