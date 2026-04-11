import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Home() {
  const mockupImage = PlaceHolderImages.find(img => img.id === 'hero-mockup');

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#1a1a1a]">
      <main className="flex-1 flex flex-col lg:flex-row items-center justify-center container mx-auto px-6 py-12 lg:py-0 gap-12 lg:gap-24">
        {/* Left Content */}
        <div className="flex-1 flex flex-col space-y-8 max-w-2xl text-center lg:text-left">
          <div className="space-y-4">
            <h1 className="text-6xl md:text-8xl font-black tracking-tighter leading-[0.9] uppercase">
              your phone is<br />
              taking you<br />
              <span className="text-primary italic">away from God</span>
            </h1>
            <p className="text-2xl md:text-3xl font-medium text-muted-foreground tracking-tight">
              block your phone until you <span className="text-primary">pray</span>
            </p>
          </div>

          <div className="flex flex-wrap justify-center lg:justify-start gap-4 pt-4">
            {/* App Store Button */}
            <a href="#" className="transition-transform hover:scale-105">
              <div className="bg-black text-white rounded-xl px-6 py-3 flex items-center gap-3 border border-white/10">
                <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.5 13c-.01-3.12 2.54-4.63 2.66-4.7-1.44-2.11-3.69-2.39-4.49-2.42-1.92-.2-3.75 1.13-4.73 1.13-.97 0-2.48-1.1-4.08-1.07-2.1.03-4.04 1.23-5.11 3.12-2.18 3.8-.56 9.42 1.56 12.48 1.04 1.5 2.27 3.18 3.89 3.12 1.56-.06 2.15-1.01 4.04-1.01 1.88 0 2.43 1.01 4.07 0.98 1.67-.03 2.74-1.52 3.76-3 1.18-1.72 1.67-3.39 1.69-3.48-.04-.01-3.26-1.25-3.29-4.88zm-2.81-8.52c.86-1.05 1.44-2.51 1.28-3.97-1.25.05-2.77.84-3.67 1.89-.8.93-1.51 2.42-1.32 3.84 1.39.11 2.84-.71 3.71-1.76z"/>
                </svg>
                <div className="flex flex-col items-start leading-tight">
                  <span className="text-[10px] uppercase font-bold opacity-70">Download on the</span>
                  <span className="text-xl font-bold">App Store</span>
                </div>
              </div>
            </a>

            {/* Google Play Button */}
            <a href="#" className="transition-transform hover:scale-105">
              <div className="bg-black text-white rounded-xl px-6 py-3 flex items-center gap-3 border border-white/10">
                <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.61 3,21.09 3,20.5M16.81,15.12L18.81,17.12L4.65,22.35C4.31,22.48 3.96,22.45 3.69,22.31L13.5,12.5L16.81,15.12M13.5,11.5L3.69,1.69C3.96,1.55 4.31,1.52 4.65,1.65L18.81,6.88L16.81,8.88L13.5,11.5M14.5,12.5L17.5,10.12L21.35,11.5C21.75,11.64 22,12 22,12.5C22,13 21.75,13.36 21.35,13.5L17.5,14.88L14.5,12.5Z"/>
                </svg>
                <div className="flex flex-col items-start leading-tight">
                  <span className="text-[10px] uppercase font-bold opacity-70">GET IT ON</span>
                  <span className="text-xl font-bold">Google Play</span>
                </div>
              </div>
            </a>
          </div>
        </div>

        {/* Right Content - Mockup Card */}
        <div className="w-full max-w-[450px] aspect-[3/4] relative bg-primary rounded-[3rem] p-12 flex items-center justify-center shadow-2xl overflow-hidden">
          <div className="relative w-full h-full transform scale-110 translate-y-8">
            {mockupImage && (
              <Image 
                src={mockupImage.imageUrl} 
                alt={mockupImage.description}
                fill
                className="object-contain drop-shadow-[0_35px_35px_rgba(0,0,0,0.5)]"
                priority
                data-ai-hint="smartphone app"
              />
            )}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="py-12 border-t border-gray-100">
        <div className="container mx-auto px-6 flex flex-col items-center gap-6">
          <nav className="flex flex-wrap justify-center gap-x-8 gap-y-2 text-sm font-medium text-muted-foreground">
            <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
            <span className="hidden md:inline text-gray-300">•</span>
            <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
            <span className="hidden md:inline text-gray-300">•</span>
            <a href="#" className="hover:text-primary transition-colors">Contact Us</a>
            <span className="hidden md:inline text-gray-300">•</span>
            <a href="#" className="hover:text-primary transition-colors">Manage Subscription</a>
          </nav>
          <p className="text-sm text-muted-foreground/60">
            © 2026 Prayer Lock. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
