import GalleryGrid from '@/components/GalleryGrid';
import { commercialPhotos } from '@/data/photos';

export default function CommercialPage() {
  return (
    <div className="pt-32 px-4 sm:px-12 min-h-screen">
      <header className="mb-16">
        <h1 className="font-display text-5xl sm:text-7xl text-off-white mb-6">
          COMMERCIAL
        </h1>
        <p className="font-mono text-mid-gray text-xs sm:text-sm tracking-widest uppercase max-w-lg leading-relaxed">
          Campaigns & Lookbooks.
        </p>
      </header>
      
      <GalleryGrid photos={commercialPhotos} />
    </div>
  );
}
