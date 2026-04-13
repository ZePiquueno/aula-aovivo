import { ArrowRight, CheckCircle2, Globe, Lock, Stethoscope, PawPrint, HeartPulse, Syringe } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-[#09090B] text-white font-sans overflow-hidden selection:bg-[#E2F163] selection:text-black">
      {/* Grid Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none"></div>

      {/* Top Banner */}
      <div className="relative z-10 w-full bg-zinc-900/50 backdrop-blur-sm border-b border-white/5 py-2.5 px-4 flex items-center justify-center gap-2 text-xs sm:text-sm text-zinc-300 text-center">
        <Globe className="w-4 h-4 text-[#E2F163] shrink-0" />
        <span>Aula ao vivo e gratuita | Exclusiva para médicos veterinários</span>
      </div>

      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-24 lg:pt-24 min-h-[calc(100vh-44px)] flex flex-col justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-8 items-center">
          
          {/* Left Column - Content */}
          <div className="max-w-xl">
            {/* Author Badge */}
            <div className="flex items-center gap-3 mb-8">
              <img 
                src="https://i.ibb.co/FqDSCHWq/dgg.webp" 
                alt="Dra. Polyana Felinos" 
                className="w-12 h-12 rounded-full border border-white/10 object-cover"
              />
              <div>
                <p className="font-medium text-zinc-100">Dra. Polyana Felinos</p>
                <p className="text-xs text-zinc-500">Médica Veterinária Especialista em Felinos</p>
              </div>
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6 leading-[1.1]">
              Você já travou <br className="hidden lg:block"/>
              diante de um <span className="text-[#E2F163]">caso felino</span> <br className="hidden lg:block"/>
              e não sabia qual <br className="hidden lg:block"/>
              conduta seguir?
            </h1>

            {/* Subheadline */}
            <p className="text-lg text-zinc-400 mb-10 leading-relaxed">
              No dia 14 de maio, vou abrir 3 casos clínicos reais da minha rotina ao vivo. Histórico, exames, raciocínio, conduta e desfecho. Tudo do jeito que acontece no dia a dia, tudo na prática.
            </p>

            {/* CTA Button */}
            <button className="group relative w-full sm:w-auto bg-[#E2F163] hover:bg-[#d4e352] text-black font-semibold text-lg px-8 py-4 rounded-full flex items-center justify-center gap-3 transition-all duration-300 hover:scale-105 active:scale-95">
              <span>Entrar no Grupo VIP agora</span>
              <div className="bg-black/10 rounded-full p-1 transition-transform group-hover:translate-x-1">
                <ArrowRight className="w-5 h-5" />
              </div>
            </button>

            {/* Features/Trust markers */}
            <div className="mt-10 space-y-4">
              <div className="flex items-start gap-3 text-sm text-zinc-400">
                <Lock className="w-5 h-5 text-zinc-500 shrink-0 mt-0.5" />
                <p>Vagas <strong className="text-zinc-200 font-medium">estritamente limitadas</strong>.</p>
              </div>
              <div className="flex items-start gap-3 text-sm text-zinc-400">
                <CheckCircle2 className="w-5 h-5 text-[#E2F163] shrink-0 mt-0.5" />
                <p>Quem entrar no grupo VIP vai assistir a uma <strong className="text-[#E2F163] font-medium">aula exclusiva de 3 casos clínicos</strong>.</p>
              </div>
            </div>
          </div>

          {/* Right Column - Visuals */}
          <div className="relative w-full aspect-square lg:aspect-auto lg:h-[700px] flex items-center justify-center">
            
            {/* Abstract glow behind image */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-[#E2F163]/5 blur-[120px] rounded-full pointer-events-none"></div>

            {/* Main Expert Image Placeholder */}
            <div className="relative z-10 w-full max-w-md mx-auto">
              <div className="absolute inset-0 bg-gradient-to-t from-[#09090B] via-transparent to-transparent z-20 h-full w-full bottom-0"></div>
              <img 
                src="https://i.ibb.co/ZR87KM3n/asd.webp" 
                alt="Dra. Polyana Felinos" 
                className="w-full h-auto object-cover rounded-2xl relative z-10 [mask-image:linear-gradient(to_bottom,black_70%,transparent_100%)]"
              />
            </div>

            {/* Floating UI Elements (Simulating the veterinary vibe) */}
            <div className="absolute top-10 left-0 lg:-left-10 z-20 bg-zinc-900/80 backdrop-blur-md border border-white/10 p-3 rounded-xl flex flex-col gap-4 shadow-2xl animate-[bounce_4s_infinite_ease-in-out]">
              <div className="p-2 bg-white/5 rounded-lg hover:bg-white/10 transition-colors cursor-pointer"><Stethoscope className="w-5 h-5 text-zinc-400" /></div>
              <div className="p-2 bg-white/5 rounded-lg hover:bg-white/10 transition-colors cursor-pointer"><PawPrint className="w-5 h-5 text-zinc-400" /></div>
              <div className="p-2 bg-white/5 rounded-lg hover:bg-white/10 transition-colors cursor-pointer"><HeartPulse className="w-5 h-5 text-zinc-400" /></div>
              <div className="p-2 bg-white/5 rounded-lg hover:bg-white/10 transition-colors cursor-pointer"><Syringe className="w-5 h-5 text-zinc-400" /></div>
            </div>

            {/* Floating Badge */}
            <div className="absolute bottom-12 lg:bottom-32 right-0 lg:-right-10 z-30 bg-zinc-900/90 backdrop-blur-xl border border-white/10 px-6 py-3 rounded-full shadow-2xl animate-[bounce_5s_infinite_ease-in-out_reverse]">
              <p className="text-xs font-bold tracking-widest text-zinc-300 uppercase flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#E2F163] animate-pulse"></span>
                + de 10.000 felinos atendidos
              </p>
            </div>

            {/* Decorative blurred shapes */}
            <div className="absolute top-1/4 right-10 w-32 h-32 bg-white/5 rounded-full blur-3xl"></div>
            <div className="absolute bottom-1/4 left-10 w-40 h-40 bg-[#E2F163]/10 rounded-full blur-3xl"></div>

          </div>
        </div>
      </main>
    </div>
  );
}
