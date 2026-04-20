
'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';

function LegalContent() {
  const searchParams = useSearchParams();
  const [activeTab, setActiveTab] = useState<'privacy' | 'terms'>('privacy');

  useEffect(() => {
    const tab = searchParams.get('tab');
    if (tab === 'terms') setActiveTab('terms');
    else if (tab === 'privacy') setActiveTab('privacy');
  }, [searchParams]);

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#1A1A1A] font-body antialiased">
      {/* Header */}
      <header className="bg-white border-b border-[#E8E8E8] px-10 py-6 sticky top-0 z-[100] flex items-center gap-4">
        <div className="w-10 h-10 bg-[#FF6B35] rounded-[10px] flex items-center justify-center">
          <svg className="w-[22px] h-[22px] fill-white" viewBox="0 0 24 24">
            <path d="M12 2C8.13 2 5 5.13 5 9c0 2.38 1.19 4.47 3 5.74V17c0 .55.45 1 1 1h6c.55 0 1-.45 1-1v-2.26c1.81-1.27 3-3.36 3-5.74 0-3.87-3.13-7-7-7zm2 14H10v-1h4v1zm0-3H10v-1h4v1z" />
          </svg>
        </div>
        <h1 className="font-headline text-[22px] font-bold">ORAI</h1>
        <span className="text-[13px] text-[#6B6B6B] ml-auto">Documentos Legais</span>
      </header>

      {/* Nav tabs */}
      <div className="flex bg-white border-b-2 border-[#E8E8E8] px-10">
        <button
          onClick={() => setActiveTab('privacy')}
          className={`px-8 py-4 font-semibold transition-all border-b-2 tracking-[0.5px] uppercase text-[12px] ${
            activeTab === 'privacy'
              ? 'text-[#FF6B35] border-[#FF6B35]'
              : 'text-[#6B6B6B] border-transparent hover:text-[#1A1A1A]'
          }`}
        >
          Política de Privacidade
        </button>
        <button
          onClick={() => setActiveTab('terms')}
          className={`px-8 py-4 font-semibold transition-all border-b-2 tracking-[0.5px] uppercase text-[12px] ${
            activeTab === 'terms'
              ? 'text-[#FF6B35] border-[#FF6B35]'
              : 'text-[#6B6B6B] border-transparent hover:text-[#1A1A1A]'
          }`}
        >
          Termos de Uso
        </button>
      </div>

      <div className="max-w-[800px] mx-auto px-10 my-[60px]">
        {activeTab === 'privacy' ? (
          <section className="animate-in fade-in slide-in-from-bottom-2 duration-500">
            <div className="text-center py-[60px] pb-12 border-b border-[#E8E8E8] mb-12">
              <div className="inline-flex items-center gap-2 bg-[#FFF0EB] text-[#FF6B35] px-4 py-[6px] rounded-full text-[12px] font-semibold tracking-wider uppercase mb-6">
                🔒 Privacidade
              </div>
              <h2 className="font-headline text-[42px] font-bold leading-tight mb-4 text-[#1A1A1A]">
                Política de Privacidade
              </h2>
              <p className="text-[#6B6B6B] text-[16px] max-w-[500px] mx-auto">
                Entenda como o ORAI coleta, usa e protege suas informações pessoais.
              </p>
              <div className="mt-6 text-[13px] text-[#6B6B6B] bg-[#E8E8E8] inline-block px-4 py-1 rounded-full">
                Última atualização: Abril de 2026
              </div>
            </div>

            <div className="mb-12 pb-12 border-b border-[#E8E8E8]">
              <div className="text-[11px] font-semibold text-[#FF6B35] tracking-[2px] uppercase mb-2">01</div>
              <h3 className="font-headline text-[26px] font-bold mb-5 leading-tight">Quem Somos</h3>
              <p className="text-[#444] text-[15px] mb-4 leading-[1.9]">
                O ORAI é um aplicativo cristão de hábito de oração e bloqueio de aplicativos, desenvolvido e operado por
                Felippe Passaglia, com sede no Brasil. Este documento descreve nossas práticas de privacidade em relação
                ao aplicativo ORAI disponível na App Store.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
                <div className="bg-white border border-[#E8E8E8] rounded-xl p-5">
                  <div className="text-[11px] font-semibold text-[#FF6B35] tracking-wider uppercase mb-2">Desenvolvedor</div>
                  <div className="text-[14px] font-semibold text-[#1A1A1A]">Felippe Passaglia</div>
                </div>
                <div className="bg-white border border-[#E8E8E8] rounded-xl p-5">
                  <div className="text-[11px] font-semibold text-[#FF6B35] tracking-wider uppercase mb-2">País</div>
                  <div className="text-[14px] font-semibold text-[#1A1A1A]">Brasil</div>
                </div>
                <div className="bg-white border border-[#E8E8E8] rounded-xl p-5">
                  <div className="text-[11px] font-semibold text-[#FF6B35] tracking-wider uppercase mb-2">App</div>
                  <div className="text-[14px] font-semibold text-[#1A1A1A]">ORAI - Oração e Bloqueio</div>
                </div>
                <div className="bg-white border border-[#E8E8E8] rounded-xl p-5">
                  <div className="text-[11px] font-semibold text-[#FF6B35] tracking-wider uppercase mb-2">Plataforma</div>
                  <div className="text-[14px] font-semibold text-[#1A1A1A]">iOS (App Store)</div>
                </div>
              </div>
            </div>

            <div className="mb-12 pb-12 border-b border-[#E8E8E8]">
              <div className="text-[11px] font-semibold text-[#FF6B35] tracking-[2px] uppercase mb-2">02</div>
              <h3 className="font-headline text-[26px] font-bold mb-5 leading-tight">Informações que Coletamos</h3>
              <p className="text-[#444] text-[15px] mb-4 leading-[1.9]">
                O ORAI coleta apenas as informações estritamente necessárias para fornecer o serviço de oração
                personalizada e gerenciamento de uso do dispositivo.
              </p>
              <ul className="my-4">
                {[
                  { label: 'Informações de perfil', desc: 'Nome fornecido pelo usuário durante o onboarding para personalização das orações.' },
                  { label: 'Preferências espirituais', desc: 'Estado emocional, objetivos de fé e denominação cristã, usados exclusivamente para gerar orações personalizadas com IA.' },
                  { label: 'Dados de uso do dispositivo', desc: 'Informações sobre o uso do tempo de tela, coletadas localmente via Apple Screen Time API (FamilyControls). Esses dados nunca saem do dispositivo.' },
                  { label: 'Sequência de oração (streak)', desc: 'Registro de dias consecutivos de oração, armazenado localmente no dispositivo.' },
                  { label: 'Dados de assinatura', desc: 'Gerenciados pela Apple App Store e RevenueCat. Não armazenamos dados de cartão de crédito.' }
                ].map((item, i) => (
                  <li key={i} className="pl-6 relative py-[10px] border-b border-[#E8E8E8] text-[#444] text-[15px] last:border-0">
                    <span className="absolute left-0 top-[18px] w-2 h-2 bg-[#FF6B35] rounded-full" />
                    <strong>{item.label}:</strong> {item.desc}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mb-12 pb-12 border-b border-[#E8E8E8]">
              <div className="text-[11px] font-semibold text-[#FF6B35] tracking-[2px] uppercase mb-2">03</div>
              <h3 className="font-headline text-[26px] font-bold mb-5 leading-tight">Como Usamos suas Informações</h3>
              <p className="text-[#444] text-[15px] mb-4 leading-[1.9]">Usamos suas informações exclusivamente para:</p>
              <ul className="my-4">
                {[
                  'Gerar orações personalizadas com inteligência artificial baseadas no seu estado emocional e objetivos espirituais.',
                  'Bloquear aplicativos distrativos nos horários de oração definidos por você.',
                  'Rastrear sua sequência de orações e fornecer motivação espiritual.',
                  'Processar e gerenciar sua assinatura premium.',
                  'Enviar notificações de lembrete de oração (somente com sua permissão).'
                ].map((item, i) => (
                  <li key={i} className="pl-6 relative py-[10px] border-b border-[#E8E8E8] text-[#444] text-[15px] last:border-0">
                    <span className="absolute left-0 top-[18px] w-2 h-2 bg-[#FF6B35] rounded-full" />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="bg-[#FFF0EB] border-l-4 border-[#FF6B35] p-5 py-6 rounded-r-lg my-6">
                <p className="font-semibold text-[14px] text-[#1A1A1A]">
                  🙏 Nunca usamos seus dados para publicidade, nem vendemos ou compartilhamos suas informações com terceiros para fins comerciais.
                </p>
              </div>
            </div>

            <div className="mb-12 pb-12 border-b border-[#E8E8E8]">
              <div className="text-[11px] font-semibold text-[#FF6B35] tracking-[2px] uppercase mb-2">04</div>
              <h3 className="font-headline text-[26px] font-bold mb-5 leading-tight">Screen Time e FamilyControls</h3>
              <p className="text-[#444] text-[15px] mb-4 leading-[1.9]">
                O ORAI utiliza a API FamilyControls da Apple para a funcionalidade de bloqueio de aplicativos. É importante entender:
              </p>
              <ul className="my-4">
                {[
                  { label: 'Uso individual', desc: 'O bloqueio é configurado e controlado exclusivamente pelo próprio usuário — não há controle parental ou monitoramento de terceiros.' },
                  { label: 'Dados locais', desc: 'Todos os dados de tempo de tela e aplicativos bloqueados são processados localmente no seu dispositivo e nunca enviados para nossos servidores.' },
                  { label: 'Sem compartilhamento', desc: 'Não compartilhamos dados de uso do dispositivo com nenhum terceiros, incluindo anunciantes ou corretores de dados.' },
                  { label: 'Propósito exclusivo', desc: 'O FamilyControls é usado apenas para permitir que você bloqueie voluntariamente aplicativos distrativos como forma de disciplina espiritual pessoal.' }
                ].map((item, i) => (
                  <li key={i} className="pl-6 relative py-[10px] border-b border-[#E8E8E8] text-[#444] text-[15px] last:border-0">
                    <span className="absolute left-0 top-[18px] w-2 h-2 bg-[#FF6B35] rounded-full" />
                    <strong>{item.label}:</strong> {item.desc}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mb-12 pb-12 border-b border-[#E8E8E8]">
              <div className="text-[11px] font-semibold text-[#FF6B35] tracking-[2px] uppercase mb-2">05</div>
              <h3 className="font-headline text-[26px] font-bold mb-5 leading-tight">Geração de Oração com Inteligência Artificial</h3>
              <p className="text-[#444] text-[15px] mb-4 leading-[1.9]">
                O ORAI usa inteligência artificial para gerar orações personalizadas. Veja como funciona:
              </p>
              <ul className="my-4">
                {[
                  'Seu estado emocional e objetivos espirituais são enviados de forma anônima para nosso servidor seguro (Supabase).',
                  'O servidor processa a solicitação usando a API de IA e retorna a oração gerada.',
                  'Não armazenamos as orações geradas em nossos servidores — elas existem apenas no seu dispositivo.',
                  'Os dados enviados para geração de oração não incluem informações de identificação pessoal além do nome fornecido.'
                ].map((item, i) => (
                  <li key={i} className="pl-6 relative py-[10px] border-b border-[#E8E8E8] text-[#444] text-[15px] last:border-0">
                    <span className="absolute left-0 top-[18px] w-2 h-2 bg-[#FF6B35] rounded-full" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mb-12 pb-12 border-b border-[#E8E8E8]">
              <div className="text-[11px] font-semibold text-[#FF6B35] tracking-[2px] uppercase mb-2">06</div>
              <h3 className="font-headline text-[26px] font-bold mb-5 leading-tight">Armazenamento e Segurança</h3>
              <p className="text-[#444] text-[15px] mb-4 leading-[1.9]">
                A maioria dos seus dados é armazenada localmente no seu dispositivo usando UserDefaults e Core Data do iOS, protegidos pelas medidas de segurança nativas da Apple.
              </p>
              <p className="text-[#444] text-[15px] mb-4 leading-[1.9]">
                Para dados que precisam ser transmitidos (geração de orações), usamos conexões HTTPS criptografadas. Nossa infraestrutura de servidor usa o Supabase, que implementa padrões de segurança de nível empresarial.
              </p>
            </div>

            <div className="mb-12 pb-12 border-b border-[#E8E8E8]">
              <div className="text-[11px] font-semibold text-[#FF6B35] tracking-[2px] uppercase mb-2">07</div>
              <h3 className="font-headline text-[26px] font-bold mb-5 leading-tight">Seus Direitos (LGPD)</h3>
              <p className="text-[#444] text-[15px] mb-4 leading-[1.9]">
                Em conformidade com a Lei Geral de Proteção de Dados (LGPD), você tem os seguintes direitos:
              </p>
              <ul className="my-4">
                {[
                  { label: 'Acesso', desc: 'Solicitar acesso aos seus dados pessoais que processamos.' },
                  { label: 'Correção', desc: 'Solicitar a correção de dados incorretos ou incompletos.' },
                  { label: 'Exclusão', desc: 'Solicitar a exclusão dos seus dados pessoais.' },
                  { label: 'Portabilidade', desc: 'Receber seus dados em formato estruturado.' },
                  { label: 'Revogação', desc: 'Revogar o consentimento dado anteriormente a qualquer momento.' }
                ].map((item, i) => (
                  <li key={i} className="pl-6 relative py-[10px] border-b border-[#E8E8E8] text-[#444] text-[15px] last:border-0">
                    <span className="absolute left-0 top-[18px] w-2 h-2 bg-[#FF6B35] rounded-full" />
                    <strong>{item.label}:</strong> {item.desc}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mb-12 pb-12 border-b border-[#E8E8E8]">
              <div className="text-[11px] font-semibold text-[#FF6B35] tracking-[2px] uppercase mb-2">08</div>
              <h3 className="font-headline text-[26px] font-bold mb-5 leading-tight">Menores de Idade</h3>
              <p className="text-[#444] text-[15px] mb-4 leading-[1.9]">
                O ORAI não é direcionado a crianças menores de 13 anos. Não coletamos intencionalmente informações pessoais de crianças. Se você acredita que uma criança nos forneceu dados pessoais, entre em contato conosco imediatamente.
              </p>
            </div>

            <div className="mb-12">
              <div className="text-[11px] font-semibold text-[#FF6B35] tracking-[2px] uppercase mb-2">09</div>
              <h3 className="font-headline text-[26px] font-bold mb-5 leading-tight">Alterações nesta Política</h3>
              <p className="text-[#444] text-[15px] mb-4 leading-[1.9]">
                Podemos atualizar esta Política de Privacidade periodicamente. Notificaremos sobre alterações significativas através de notificação no aplicativo ou por e-mail. O uso continuado do ORAI após tais alterações constitui sua aceitação da política revisada.
              </p>
            </div>

            <div className="bg-[#1A1A1A] rounded-2xl p-10 text-center mt-[60px]">
              <h4 className="font-headline text-[24px] text-white mb-3">Dúvidas sobre Privacidade?</h4>
              <p className="text-white/60 text-[14px] mb-6">Entre em contato com nosso responsável pelo tratamento de dados.</p>
              <Link href="mailto:contato@orai.site" className="inline-block bg-[#FF6B35] text-white px-8 py-3 rounded-full font-semibold text-[14px]">
                contato@orai.site
              </Link>
            </div>
          </section>
        ) : (
          <section className="animate-in fade-in slide-in-from-bottom-2 duration-500">
            <div className="text-center py-[60px] pb-12 border-b border-[#E8E8E8] mb-12">
              <div className="inline-flex items-center gap-2 bg-[#FFF0EB] text-[#FF6B35] px-4 py-[6px] rounded-full text-[12px] font-semibold tracking-wider uppercase mb-6">
                📋 Termos
              </div>
              <h2 className="font-headline text-[42px] font-bold leading-tight mb-4 text-[#1A1A1A]">
                Termos de Uso
              </h2>
              <p className="text-[#6B6B6B] text-[16px] max-w-[500px] mx-auto">
                Leia atentamente os termos que regem o uso do aplicativo ORAI.
              </p>
              <div className="mt-6 text-[13px] text-[#6B6B6B] bg-[#E8E8E8] inline-block px-4 py-1 rounded-full">
                Última atualização: Abril de 2026
              </div>
            </div>

            <div className="mb-12 pb-12 border-b border-[#E8E8E8]">
              <div className="text-[11px] font-semibold text-[#FF6B35] tracking-[2px] uppercase mb-2">01</div>
              <h3 className="font-headline text-[26px] font-bold mb-5 leading-tight">Aceitação dos Termos</h3>
              <p className="text-[#444] text-[15px] mb-4 leading-[1.9]">
                Ao baixar, instalar ou usar o aplicativo ORAI, você concorda com estes Termos de Uso. Se você não concordar com qualquer parte destes termos, não use o aplicativo.
              </p>
              <div className="bg-[#FFF0EB] border-l-4 border-[#FF6B35] p-5 py-6 rounded-r-lg my-6">
                <p className="font-semibold text-[14px] text-[#1A1A1A]">
                  📱 Estes termos constituem um acordo legal entre você e Felippe Passaglia, desenvolvedor do ORAI.
                </p>
              </div>
            </div>

            <div className="mb-12 pb-12 border-b border-[#E8E8E8]">
              <div className="text-[11px] font-semibold text-[#FF6B35] tracking-[2px] uppercase mb-2">02</div>
              <h3 className="font-headline text-[26px] font-bold mb-5 leading-tight">Descrição do Serviço</h3>
              <p className="text-[#444] text-[15px] mb-4 leading-[1.9]">O ORAI é um aplicativo cristão de hábito de oração que oferece:</p>
              <ul className="my-4">
                {[
                  'Bloqueio voluntário de aplicativos distrativos nos horários de oração definidos pelo usuário.',
                  'Geração de orações personalizadas com inteligência artificial.',
                  'Acompanhamento de sequência (streak) de oração diária.',
                  'Versículos diários e conteúdo devocional cristão.',
                  'Notificações de lembrete de oração (com permissão do usuário).'
                ].map((item, i) => (
                  <li key={i} className="pl-6 relative py-[10px] border-b border-[#E8E8E8] text-[#444] text-[15px] last:border-0">
                    <span className="absolute left-0 top-[18px] w-2 h-2 bg-[#FF6B35] rounded-full" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mb-12 pb-12 border-b border-[#E8E8E8]">
              <div className="text-[11px] font-semibold text-[#FF6B35] tracking-[2px] uppercase mb-2">03</div>
              <h3 className="font-headline text-[26px] font-bold mb-5 leading-tight">Uso Aceitável</h3>
              <p className="text-[#444] text-[15px] mb-4 leading-[1.9]">Ao usar o ORAI, você concorda em:</p>
              <ul className="my-4">
                {[
                  'Usar o aplicativo apenas para finalidades de disciplina espiritual pessoal e hábito de oração.',
                  'Não tentar contornar, desativar ou interferir com os mecanismos de bloqueio de aplicativos.',
                  'Não usar o aplicativo para monitorar ou controlar o dispositivo de outra pessoa sem seu consentimento.',
                  'Não reverter a engenharia, descompilar ou tentar extrair o código-fonte do aplicativo.',
                  'Cumprir todas as leis e regulamentos aplicáveis ao usar o serviço.'
                ].map((item, i) => (
                  <li key={i} className="pl-6 relative py-[10px] border-b border-[#E8E8E8] text-[#444] text-[15px] last:border-0">
                    <span className="absolute left-0 top-[18px] w-2 h-2 bg-[#FF6B35] rounded-full" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mb-12 pb-12 border-b border-[#E8E8E8]">
              <div className="text-[11px] font-semibold text-[#FF6B35] tracking-[2px] uppercase mb-2">04</div>
              <h3 className="font-headline text-[26px] font-bold mb-5 leading-tight">Assinaturas e Pagamentos</h3>
              <p className="text-[#444] text-[15px] mb-4 leading-[1.9]">O ORAI oferece um período de teste gratuito seguido de planos de assinatura premium:</p>
              <ul className="my-4">
                {[
                  { label: 'Plano Semanal', desc: 'Renovação automática semanal via Apple App Store.' },
                  { label: 'Plano Anual', desc: 'Renovação automática anual via Apple App Store, com período de teste gratuito de 3 dias.' },
                  { label: 'Cancelamento', desc: 'Você pode cancelar a assinatura a qualquer momento através das configurações da App Store no seu iPhone. O cancelamento entra em vigor no fim do período atual.' },
                  { label: 'Reembolsos', desc: 'Solicitações de reembolso são gerenciadas exclusivamente pela Apple, conforme sua política de reembolso.' },
                  { label: 'Renovação automática', desc: 'A assinatura é renovada automaticamente, a menos que seja cancelada pelo menos 24 horas antes do fim do período atual.' }
                ].map((item, i) => (
                  <li key={i} className="pl-6 relative py-[10px] border-b border-[#E8E8E8] text-[#444] text-[15px] last:border-0">
                    <span className="absolute left-0 top-[18px] w-2 h-2 bg-[#FF6B35] rounded-full" />
                    <strong>{item.label}:</strong> {item.desc}
                  </li>
                ))}
              </ul>
              <div className="bg-[#FFF0EB] border-l-4 border-[#FF6B35] p-5 py-6 rounded-r-lg my-6">
                <p className="font-semibold text-[14px] text-[#1A1A1A]">
                  💳 Todos os pagamentos são processados pela Apple App Store. O ORAI nunca tem acesso aos seus dados de pagamento.
                </p>
              </div>
            </div>

            <div className="mb-12 pb-12 border-b border-[#E8E8E8]">
              <div className="text-[11px] font-semibold text-[#FF6B35] tracking-[2px] uppercase mb-2">05</div>
              <h3 className="font-headline text-[26px] font-bold mb-5 leading-tight">Funcionalidade de Bloqueio de Aplicativos</h3>
              <p className="text-[#444] text-[15px] mb-4 leading-[1.9]">A funcionalidade de bloqueio de aplicativos do ORAI:</p>
              <ul className="my-4">
                {[
                  'É ativada voluntariamente pelo próprio usuário e pode ser desativada a qualquer momento.',
                  'Utiliza a API FamilyControls da Apple exclusivamente para gerenciamento pessoal do dispositivo.',
                  'Não monitora o conteúdo dos aplicativos bloqueados — apenas restringe o acesso durante os horários de oração.',
                  'Oferece a opção de "Desbloquear por urgência" para casos em que o acesso imediato seja necessário.',
                  'Não substitui julgamento pessoal — o usuário mantém controle total sobre seu dispositivo.'
                ].map((item, i) => (
                  <li key={i} className="pl-6 relative py-[10px] border-b border-[#E8E8E8] text-[#444] text-[15px] last:border-0">
                    <span className="absolute left-0 top-[18px] w-2 h-2 bg-[#FF6B35] rounded-full" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mb-12 pb-12 border-b border-[#E8E8E8]">
              <div className="text-[11px] font-semibold text-[#FF6B35] tracking-[2px] uppercase mb-2">06</div>
              <h3 className="font-headline text-[26px] font-bold mb-5 leading-tight">Conteúdo Gerado por IA</h3>
              <p className="text-[#444] text-[15px] mb-4 leading-[1.9]">As orações geradas pelo ORAI são criadas por inteligência artificial e têm caráter de sugestão espiritual. Ao usar este recurso, você entende que:</p>
              <ul className="my-4">
                {[
                  'As orações são geradas automaticamente e não representam orientação teológica oficial de nenhuma denominação.',
                  'O conteúdo gerado é de natureza genérica e não substitui aconselhamento pastoral ou espiritual profissional.',
                  'Ocasionalmente, erros ou imprecisões podem ocorrer no conteúdo gerado — relate qualquer problema pelo e-mail de suporte.'
                ].map((item, i) => (
                  <li key={i} className="pl-6 relative py-[10px] border-b border-[#E8E8E8] text-[#444] text-[15px] last:border-0">
                    <span className="absolute left-0 top-[18px] w-2 h-2 bg-[#FF6B35] rounded-full" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mb-12 pb-12 border-b border-[#E8E8E8]">
              <div className="text-[11px] font-semibold text-[#FF6B35] tracking-[2px] uppercase mb-2">07</div>
              <h3 className="font-headline text-[26px] font-bold mb-5 leading-tight">Propriedade Intelectual</h3>
              <p className="text-[#444] text-[15px] mb-4 leading-[1.9]">Todo o conteúdo do ORAI, incluindo design, código, textos, images e marca, é propriedade exclusiva de Felippe Passaglia e está protegido por leis de direitos autorais. É proibido reproduzir, distribuir ou criar obras derivadas sem autorização expressa por escrito.</p>
            </div>

            <div className="mb-12 pb-12 border-b border-[#E8E8E8]">
              <div className="text-[11px] font-semibold text-[#FF6B35] tracking-[2px] uppercase mb-2">08</div>
              <h3 className="font-headline text-[26px] font-bold mb-5 leading-tight">Limitação de Responsabilidade</h3>
              <p className="text-[#444] text-[15px] mb-4 leading-[1.9]">O ORAI é fornecido "como está", sem garantias de qualquer tipo. Não nos responsabilizamos por:</p>
              <ul className="my-4">
                {[
                  'Interrupções temporárias no serviço por manutenção ou falhas técnicas.',
                  'Perda de dados em caso de falha do dispositivo ou desinstalação do aplicativo.',
                  'Decisões pessoais tomadas com base no conteúdo gerado pelo aplicativo.',
                  'Compatibilidade com versões futuras do sistema operacional iOS.'
                ].map((item, i) => (
                  <li key={i} className="pl-6 relative py-[10px] border-b border-[#E8E8E8] text-[#444] text-[15px] last:border-0">
                    <span className="absolute left-0 top-[18px] w-2 h-2 bg-[#FF6B35] rounded-full" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mb-12 pb-12 border-b border-[#E8E8E8]">
              <div className="text-[11px] font-semibold text-[#FF6B35] tracking-[2px] uppercase mb-2">09</div>
              <h3 className="font-headline text-[26px] font-bold mb-5 leading-tight">Rescisão</h3>
              <p className="text-[#444] text-[15px] mb-4 leading-[1.9]">Reservamo-nos o direito de encerrar ou suspender o acesso ao ORAI em caso de violação destes Termos de Uso. Você pode encerrar sua conta a qualquer momento desinstalando o aplicativo e cancelando sua assinatura.</p>
            </div>

            <div className="mb-12">
              <div className="text-[11px] font-semibold text-[#FF6B35] tracking-[2px] uppercase mb-2">10</div>
              <h3 className="font-headline text-[26px] font-bold mb-5 leading-tight">Lei Aplicável</h3>
              <p className="text-[#444] text-[15px] mb-4 leading-[1.9]">Estes Termos de Uso são regidos pelas leis da República Federativa do Brasil. Qualquer disputa decorrente do uso do ORAI será submetida à jurisdição dos tribunais brasileiros competentes.</p>
            </div>

            <div className="bg-[#1A1A1A] rounded-2xl p-10 text-center mt-[60px]">
              <h4 className="font-headline text-[24px] text-white mb-3">Dúvidas sobre os Termos?</h4>
              <p className="text-white/60 text-[14px] mb-6">Entre em contato com nossa equipe de suporte.</p>
              <Link href="mailto:contato@orai.site" className="inline-block bg-[#FF6B35] text-white px-8 py-3 rounded-full font-semibold text-[14px]">
                contato@orai.site
              </Link>
            </div>
          </section>
        )}
      </div>

      {/* Footer */}
      <footer className="text-center p-10 border-t border-[#E8E8E8] mt-20 text-[#6B6B6B] text-[13px]">
        <p>© 2026 <strong className="text-[#FF6B35]">ORAI</strong> — Desenvolvido com 🙏 no Brasil por Felippe Passaglia</p>
        <p className="mt-2">Todos os direitos reservados · ORAI - Oração e Bloqueio de Apps</p>
      </footer>
    </div>
  );
}

export default function LegalPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-white" />}>
      <LegalContent />
    </Suspense>
  );
}
