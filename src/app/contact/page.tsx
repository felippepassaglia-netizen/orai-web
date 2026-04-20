
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Mail, ArrowLeft, Send } from "lucide-react";

export default function ContactPage() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulação de envio
    await new Promise((resolve) => setTimeout(resolve, 1500));

    toast({
      title: "Mensagem enviada!",
      description: "Recebemos sua mensagem e responderemos em breve em contato@orai.site",
    });

    (e.target as HTMLFormElement).reset();
    setIsSubmitting(false);
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#1A1A1A] font-body antialiased">
      {/* Header */}
      <header className="bg-white border-b border-[#E8E8E8] px-10 py-6 sticky top-0 z-[100] flex items-center">
        <Link href="/" className="flex items-center gap-2 group">
          <ArrowLeft className="w-5 h-5 text-[#6B6B6B] group-hover:text-primary transition-colors" />
          <span className="text-[14px] font-semibold text-[#6B6B6B] group-hover:text-primary transition-colors">Voltar</span>
        </Link>
        <div className="flex items-center gap-4 mx-auto pr-[70px]">
          <div className="w-10 h-10 bg-[#FF6B35] rounded-[10px] flex items-center justify-center">
            <svg className="w-[22px] h-[22px] fill-white" viewBox="0 0 24 24">
              <path d="M12 2C8.13 2 5 5.13 5 9c0 2.38 1.19 4.47 3 5.74V17c0 .55.45 1 1 1h6c.55 0 1-.45 1-1v-2.26c1.81-1.27 3-3.36 3-5.74 0-3.87-3.13-7-7-7zm2 14H10v-1h4v1zm0-3H10v-1h4v1z" />
            </svg>
          </div>
          <h1 className="font-headline text-[22px] font-bold">ORAI</h1>
        </div>
      </header>

      <div className="max-w-[600px] mx-auto px-6 py-[60px]">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-[#FFF0EB] text-[#FF6B35] px-4 py-[6px] rounded-full text-[12px] font-semibold tracking-wider uppercase mb-6">
            <Mail className="w-3 h-3" /> Fale Conosco
          </div>
          <h2 className="font-headline text-[42px] font-bold leading-tight mb-4 text-[#1A1A1A]">
            Como podemos ajudar?
          </h2>
          <p className="text-[#6B6B6B] text-[16px]">
            Tem alguma dúvida, sugestão ou precisa de suporte espiritual? Nossa equipe está pronta para ouvir você.
          </p>
        </div>

        <div className="bg-white border border-[#E8E8E8] rounded-3xl p-8 shadow-sm">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label htmlFor="name" className="text-[13px] font-bold text-[#1A1A1A] uppercase tracking-wider ml-1">Nome</label>
              <Input 
                id="name"
                name="name"
                placeholder="Seu nome completo" 
                required 
                className="rounded-xl border-[#E8E8E8] focus:ring-primary focus:border-primary py-6"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="email" className="text-[13px] font-bold text-[#1A1A1A] uppercase tracking-wider ml-1">E-mail</label>
              <Input 
                id="email"
                name="email"
                type="email"
                placeholder="exemplo@email.com" 
                required 
                className="rounded-xl border-[#E8E8E8] focus:ring-primary focus:border-primary py-6"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="message" className="text-[13px] font-bold text-[#1A1A1A] uppercase tracking-wider ml-1">Mensagem</label>
              <Textarea 
                id="message"
                name="message"
                placeholder="Como podemos te ajudar hoje?" 
                required 
                className="rounded-xl border-[#E8E8E8] focus:ring-primary focus:border-primary min-h-[150px] resize-none"
              />
            </div>

            <Button 
              type="submit" 
              disabled={isSubmitting}
              className="w-full bg-primary hover:bg-primary/90 text-white rounded-xl py-6 text-[16px] font-bold flex items-center gap-2 transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              {isSubmitting ? (
                "Enviando..."
              ) : (
                <>
                  Enviar Mensagem
                  <Send className="w-4 h-4" />
                </>
              )}
            </Button>
          </form>

          <div className="mt-10 pt-10 border-t border-[#E8E8E8] text-center">
            <p className="text-[13px] text-[#6B6B6B] mb-2 uppercase tracking-widest font-bold">Ou envie diretamente para</p>
            <Link 
              href="mailto:contato@orai.site" 
              className="text-[18px] font-bold text-primary hover:underline"
            >
              contato@orai.site
            </Link>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="text-center p-10 border-t border-[#E8E8E8] mt-20 text-[#6B6B6B] text-[13px]">
        <p>© 2026 <strong className="text-[#FF6B35]">ORAI</strong> — Desenvolvido com 🙏 no Brasil por Felippe Passaglia</p>
      </footer>
    </div>
  );
}
