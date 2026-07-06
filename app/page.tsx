import Image from "next/image";

export default function Home() {
  return (
    <div className="relative w-full h-[100dvh] overflow-hidden">
      <Image
        src="https://images.unsplash.com/photo-1524504280099-c128ce31c4a1?q=80&w=2000&auto=format&fit=crop"
        alt="Philo Cooper Portfolio Hero"
        fill
        className="object-cover object-center scale-105 transition-transform duration-[20s] ease-in-out hover:scale-110"
        priority
      />
      <div className="absolute inset-0 bg-gradient-to-t from-near-black/90 via-near-black/20 to-transparent"></div>
      
      <div className="absolute bottom-12 sm:bottom-20 left-4 sm:left-12 max-w-2xl z-20">
        <h1 className="font-display text-5xl sm:text-7xl md:text-[7rem] leading-none tracking-tight text-off-white mb-2 sm:mb-4">
          PHILO<br className="sm:hidden" /> COOPER
        </h1>
        <p className="font-body text-sand text-sm sm:text-base md:text-lg max-w-md font-light leading-relaxed tracking-wide">
          editorial & commercial — manila, ph
        </p>
      </div>
    </div>
  );
}
