import Image from 'next/image';
import StatsBlock from '@/components/StatsBlock';

export default function AboutPage() {
  return (
    <div className="pt-32 px-4 sm:px-12 min-h-screen pb-20">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-12 lg:gap-24">
        
        {/* Left Column - Image */}
        <div className="w-full md:w-1/2 relative">
          <div className="aspect-[3/4] relative w-full overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1200&auto=format&fit=crop"
              alt="Philo Cooper Portrait"
              fill
              className="object-cover object-center"
              sizes="(max-width: 768px) 100vw, 50vw"
              priority
            />
          </div>
        </div>

        {/* Right Column - Content */}
        <div className="w-full md:w-1/2 flex flex-col justify-center">
          <h1 className="font-display text-5xl sm:text-7xl text-off-white mb-8">
            ABOUT
          </h1>
          
          <div className="font-body text-sand text-sm sm:text-base leading-relaxed space-y-6 mb-16 max-w-lg">
            <p>
              Philo Cooper is a Philippines-based model working across editorial and commercial fashion.
            </p>
            <p>
              With a versatile range that moves easily between high-fashion concept work and approachable lifestyle campaigns, she brings presence and precision to every shoot.
            </p>
            <p>
              Available for bookings locally and open to travel.
            </p>
          </div>

          <div className="max-w-sm">
            <StatsBlock />
          </div>
        </div>

      </div>
    </div>
  );
}
