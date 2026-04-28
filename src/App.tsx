import { ArrowRight, CheckCircle2, Lock, Stethoscope, PawPrint, HeartPulse, Syringe } from 'lucide-react';

// Declaração do fbq global para evitar erro de TypeScript
declare global {
  interface Window {
    fbq: (...args: unknown[]) => void;
  }
}

function trackLeadEvent() {
  if (typeof window !== 'undefined' && typeof window.fbq === 'function') {
    window.fbq('track', 'Lead');
  }
}



export default function App() {
  return (
    <div
      className="min-h-screen text-[#1A0A40] font-[Inter,sans-serif] overflow-hidden relative"
      style={{ background: 'linear-gradient(135deg, #F5EEFF 0%, #EAD8FF 55%, #D4BFFF 100%)' }}
    >



      {/* ── Top Banner ── */}
      <div
        className="relative z-10 w-full py-3.5 px-4 flex items-center justify-center gap-3 text-white text-center"
        style={{ background: 'linear-gradient(90deg, #3B1FA3 0%, #6B3FC8 100%)' }}
      >
        <PawPrint className="w-5 h-5 shrink-0" style={{ color: '#F0C842' }} />
        <span className="font-nunito font-bold text-base sm:text-lg tracking-wide">
          Aula ao vivo e{' '}
          <span style={{ color: '#F0C842', fontWeight: 900 }}>GRATUITA</span>
          {' '}| Exclusiva para médicos veterinários
        </span>
        <PawPrint className="w-5 h-5 shrink-0" style={{ color: '#F0C842' }} />
      </div>

      {/* ── Main ── */}
      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-24 lg:pt-20 min-h-[calc(100vh-44px)] flex flex-col justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-8 items-center">

          {/* ── Coluna Esquerda ── */}
          <div className="max-w-xl anim-slide-left">

            {/* Author Badge */}
            <div className="flex items-center gap-3 mb-8">
              <div
                className="p-[3px] rounded-full"
                style={{ background: 'linear-gradient(135deg, #6B3FC8, #D4A017)' }}
              >
                <img
                  src="/image/perfil.webp"
                  alt="Dra. Polyana Felinos"
                  className="w-12 h-12 rounded-full object-cover block"
                  style={{ border: '2px solid #fff' }}
                />
              </div>
              <div>
                <p className="font-nunito font-bold text-[#1A0A40]">Dra. Polyana Felinos</p>
                <p className="text-xs" style={{ color: '#6B5E8A' }}>Médica Veterinária Especialista em Felinos</p>
              </div>
            </div>

            {/* Headline */}
            <h1 className="font-nunito text-4xl sm:text-5xl lg:text-[3.4rem] font-black tracking-tight mb-6 leading-[1.1]" style={{ color: '#1A0A40' }}>
              Você já travou <br className="hidden lg:block"/>
              diante de um{' '}
              <span className="gradient-text">caso felino</span>{' '}
              <br className="hidden lg:block"/>
              e não sabia qual <br className="hidden lg:block"/>
              conduta seguir?
            </h1>

            {/* Subheadline */}
            <div
              className="relative mb-10 rounded-2xl overflow-hidden"
              style={{
                background: 'linear-gradient(135deg, #4A23B0 0%, #6B3FC8 60%, #8B5CF6 100%)',
                boxShadow: '0 8px 32px rgba(107,63,200,0.35), inset 0 1px 0 rgba(255,255,255,0.15)',
              }}
            >
              {/* Borda dourada top */}
              <div className="absolute top-0 left-0 right-0 h-[3px]" style={{ background: 'linear-gradient(90deg, #D4A017, #F0C842, #D4A017)' }} />
              <div className="px-6 py-5">
                <p className="text-base leading-relaxed" style={{ color: 'rgba(255,255,255,0.92)' }}>
                  No dia{' '}
                  <strong
                    style={{
                      color: '#F0C842',
                      fontFamily: '\'Nunito\', sans-serif',
                      fontWeight: 900,
                    }}
                  >14 de maio</strong>, vou abrir{' '}
                  <strong
                    style={{
                      color: '#F0C842',
                      fontFamily: '\'Nunito\', sans-serif',
                      fontWeight: 900,
                    }}
                  >3 casos clínicos reais</strong>{' '}
                  da minha rotina ao vivo. Histórico, exames, raciocínio, conduta e desfecho. Tudo do jeito que acontece no dia a dia, tudo na prática.
                </p>
              </div>
              {/* Brilho interno */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{ background: 'radial-gradient(ellipse 60% 40% at 20% 20%, rgba(255,255,255,0.08) 0%, transparent 70%)' }}
              />
            </div>

            {/* CTA Button */}
            <a
              id="cta-vip-button"
              href="https://chat.whatsapp.com/Fb36uWu1rl5BXOJuraMfKA"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold anim-pulse-glow group w-full sm:w-auto text-lg px-8 py-4 flex items-center justify-center gap-3 no-underline"
              style={{ display: 'flex' }}
              onClick={trackLeadEvent}
            >
              <PawPrint className="w-5 h-5 text-white/90 group-hover:scale-110 transition-transform duration-200" />
              <span>Entrar no Grupo VIP agora</span>
              <div
                className="bg-white/20 rounded-full p-1 transition-transform group-hover:translate-x-1 duration-200"
              >
                <ArrowRight className="w-5 h-5" />
              </div>
            </a>


            {/* Trust Markers */}
            <div className="mt-8 space-y-3">
              <div className="flex items-start gap-3 text-sm card-white px-4 py-3">
                <Lock className="w-5 h-5 shrink-0 mt-0.5" style={{ color: '#6B3FC8' }} />
                <p style={{ color: '#6B5E8A' }}>
                  Vagas <strong style={{ color: '#1A0A40' }}>estritamente limitadas</strong>.
                </p>
              </div>
              <div className="flex items-start gap-3 text-sm card-white px-4 py-3">
                <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" style={{ color: '#6B3FC8' }} />
                <p style={{ color: '#6B5E8A' }}>
                  Quem entrar no grupo VIP vai assistir a uma{' '}
                  <strong style={{ color: '#3B1FA3' }}>aula exclusiva de 3 casos clínicos</strong>.
                </p>
              </div>
            </div>
          </div>

          {/* ── Coluna Direita — Hero Image ── */}
          <div className="relative w-full aspect-square lg:aspect-auto lg:h-[700px] flex items-center justify-center anim-scale-in">


            {/* Arco de fundo atrás da Dra. */}
            <div
              className="absolute inset-0 rounded-full pointer-events-none"
              style={{
                background: 'radial-gradient(ellipse 75% 85% at 55% 50%, rgba(196,168,240,0.45) 0%, transparent 70%)',
                filter: 'blur(8px)',
              }}
              aria-hidden="true"
            />

            {/* Frame da imagem com borda gradiente */}
            <div className="relative z-10 w-full max-w-md mx-auto">
              <div
                className="relative p-[3px] rounded-3xl"
                style={{ background: 'linear-gradient(135deg, rgba(107,63,200,0.4) 0%, rgba(212,160,23,0.3) 100%)' }}
              >
                <div className="rounded-3xl overflow-hidden relative" style={{ background: '#EAD8FF' }}>
                  <img
                    src="/image/hero.webp"
                    alt="Dra. Polyana Felinos"
                    className="w-full h-auto object-cover block"
                    style={{ maskImage: 'linear-gradient(to bottom, black 70%, transparent 100%)', WebkitMaskImage: 'linear-gradient(to bottom, black 70%, transparent 100%)' }}
                  />
                </div>
              </div>
            </div>

            {/* Floating — barra de ícones */}
            <div
              className="absolute top-10 left-0 lg:-left-10 z-20 card-white p-3 rounded-xl flex flex-col gap-3 shadow-xl anim-float"
            >
              <div className="p-2 rounded-lg hover:scale-110 transition-transform cursor-pointer" style={{ background: 'rgba(107,63,200,0.1)' }}>
                <Stethoscope className="w-5 h-5" style={{ color: '#6B3FC8' }} />
              </div>
              <div className="p-2 rounded-lg hover:scale-110 transition-transform cursor-pointer" style={{ background: 'rgba(107,63,200,0.1)' }}>
                <PawPrint className="w-5 h-5" style={{ color: '#6B3FC8' }} />
              </div>
              <div className="p-2 rounded-lg hover:scale-110 transition-transform cursor-pointer" style={{ background: 'rgba(107,63,200,0.1)' }}>
                <HeartPulse className="w-5 h-5" style={{ color: '#6B3FC8' }} />
              </div>
              <div className="p-2 rounded-lg hover:scale-110 transition-transform cursor-pointer" style={{ background: 'rgba(107,63,200,0.1)' }}>
                <Syringe className="w-5 h-5" style={{ color: '#6B3FC8' }} />
              </div>
            </div>

            {/* Floating — badge "+ de 10.000" */}
            <div
              className="absolute bottom-12 lg:bottom-28 right-0 lg:-right-6 z-30 anim-float-reverse"
            >
              <div
                className="px-5 py-3 rounded-full shadow-xl flex items-center gap-2"
                style={{
                  background: 'white',
                  border: '2px solid transparent',
                  backgroundClip: 'padding-box',
                  boxShadow: '0 4px 20px rgba(107,63,200,0.2), inset 0 0 0 2px rgba(107,63,200,0.2)',
                }}
              >
                <span
                  className="w-2.5 h-2.5 rounded-full animate-pulse"
                  style={{ background: 'linear-gradient(135deg, #D4A017, #F0C842)', flexShrink: 0 }}
                />
                <p className="font-nunito text-xs font-bold tracking-widest uppercase" style={{ color: '#1A0A40' }}>
                  + de 10.000 felinos atendidos
                </p>
              </div>
            </div>

            {/* Decorative blobs */}
            <div className="absolute top-1/4 right-10 w-28 h-28 rounded-full pointer-events-none" style={{ background: 'rgba(107,63,200,0.12)', filter: 'blur(32px)' }} />
            <div className="absolute bottom-1/4 left-10 w-36 h-36 rounded-full pointer-events-none" style={{ background: 'rgba(212,160,23,0.12)', filter: 'blur(32px)' }} />

          </div>
        </div>
      </main>
    </div>
  );
}

