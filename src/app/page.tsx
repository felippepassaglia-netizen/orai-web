
'use client';

import { PlaceHolderImages } from '@/lib/placeholder-images';
import Link from 'next/link';

export default function Home() {
  const videoPlaceholder = PlaceHolderImages.find(img => img.id === 'app-video-mockup');

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#1a1a1a] font-body selection:bg-primary/20 overflow-x-hidden">
      <main className="flex-1 flex flex-col md:flex-row items-center justify-center container mx-auto px-6 py-12 gap-12 md:gap-24">
        
        {/* Lado Esquerdo: Conteúdo de Texto e Botão */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left space-y-10 max-w-2xl">
          <div className="space-y-6">
            <h1 className="text-7xl md:text-[6.5rem] font-black tracking-tighter leading-[0.85] font-headline">
              Seu celular<br />
              está te<br />
              <span className="text-primary">afastando de<br />Deus</span>
            </h1>
            <p className="text-xl md:text-2xl font-medium text-muted-foreground tracking-tight">
              bloqueie seu celular até você <span className="text-primary font-bold uppercase">orar</span>
            </p>
          </div>

          {/* Botão App Store */}
          <div className="flex justify-center md:justify-start">
            <a 
              href="https://apps.apple.com/br/app/orai-ora%C3%A7%C3%A3o-di%C3%A1ria/id6761856102" 
              target="_blank" 
              rel="noopener noreferrer"
              className="transition-transform hover:scale-105 active:scale-95 shadow-2xl rounded-2xl"
            >
              <div className="bg-black text-white rounded-2xl px-10 py-4 flex items-center gap-4 border border-white/10">
                <svg className="w-10 h-10" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.5 13c-.01-3.12 2.54-4.63 2.66-4.7-1.44-2.11-3.69-2.39-4.49-2.42-1.92-.2-3.75 1.13-4.73 1.13-.97 0-2.48-1.1-4.08-1.07-2.1.03-4.04 1.23-5.11 3.12-2.18 3.8-.56 9.42 1.56 12.48 1.04 1.5 2.27 3.18 3.89 3.12 1.56-.06 2.15-1.01 4.04-1.01 1.88 0 2.43 1.01 4.07 0.98 1.67-.03 2.74-1.52 3.76-3 1.18-1.72 1.67-3.39 1.69-3.48-.04-.01-3.26-1.25-3.29-4.88zm-2.81-8.52c.86-1.05 1.44-2.51 1.28-3.97-1.25.05-2.77.84-3.67 1.89-.8.93-1.51 2.42-1.32 3.84 1.39.11 2.84-.71 3.71-1.76z"/>
                </svg>
                <div className="flex flex-col items-start leading-tight">
                  <span className="text-[11px] uppercase font-bold opacity-70 tracking-wider">Download na</span>
                  <span className="text-2xl font-bold tracking-tight">App Store</span>
                </div>
              </div>
            </a>
          </div>
        </div>

        {/* Lado Direito: Vídeo Mockup com moldura arredondada */}
        <div className="w-full max-w-[220px] md:max-w-[280px] aspect-[9/19] relative rounded-[3.5rem] border-[12px] border-primary overflow-hidden shadow-[0_40px_80px_rgba(255,102,0,0.25)] animate-fade-in bg-white">
          {videoPlaceholder && (
            <video 
              src={videoPlaceholder.imageUrl} 
              autoPlay 
              loop 
              muted 
              playsInline
              className="w-full h-full object-cover"
            />
          )}
        </div>

      </main>

      {/* Rodapé */}
      <footer className="py-10 mt-auto">
        <div className="container mx-auto px-6 flex flex-col items-center gap-6">
          <nav className="flex flex-wrap justify-center gap-x-10 text-[11px] font-bold text-muted-foreground/50 uppercase tracking-[0.2em]">
            <Link href="/legal?tab=terms" className="hover:text-primary transition-colors">termos</Link>
            <Link href="/legal?tab=privacy" className="hover:text-primary transition-colors">privacidade</Link>
            <Link href="/contact" className="hover:text-primary transition-colors">contato</Link>
          </nav>
          <p className="text-[10px] text-muted-foreground/30 font-semibold uppercase tracking-[0.25em]">
            © 2026 orai. todos os direitos reservados.
          </p>
        </div>
      </footer>
    </div>
  );
}
