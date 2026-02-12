import { useEffect, useRef } from 'react';
import { ArrowRight, Star } from 'lucide-react';

const stats = [
  { value: '500+', label: 'Aplicadores' },
  { value: '50mil', label: 'Orçamentos' },
  { value: 'R$ 10M+', label: 'Calculados' },
  { value: '4.9', label: 'Avaliação' },
];

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-fade-in');
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = heroRef.current?.querySelectorAll('.reveal');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative min-h-screen flex items-center bg-background pt-24 pb-12 overflow-hidden"
    >
      {/* Editorial Background Elements */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-secondary/30 -skew-x-12 translate-x-1/4 pointer-events-none" />
      <div className="absolute top-20 left-10 w-64 h-64 bg-accent/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container-premium relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">

          {/* Content Column */}
          <div className="max-w-2xl relative">
            <div className="reveal opacity-0 mb-8 inline-block">
              <span className="caption px-4 py-2 rounded-full border border-neutral-200 bg-white/50 backdrop-blur-sm">
                Software para aplicadores
              </span>
            </div>

            <h1 className="reveal opacity-0 heading-xl mb-8">
              Gerencie seu negócio com <span className="italic text-neutral-400 font-serif">precisão</span> absoluta
            </h1>

            <p className="reveal opacity-0 body-lg mb-10 max-w-lg">
              A ferramenta definitiva para quem exige excelência. Calcule orçamentos, otimize cortes e impressione seus clientes com uma apresentação impecável.
            </p>

            <div className="reveal opacity-0 flex flex-col sm:flex-row gap-4 mb-12">
              <a
                href="https://peliculas-br-testes.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-premium"
              >
                Começar Gratuitamente
                <ArrowRight className="w-4 h-4" />
              </a>
              <a href="#features" className="btn-secondary-premium">
                Ver Funcionalidades
              </a>
            </div>

            {/* Validation / Social Proof */}
            <div className="reveal opacity-0 flex items-center gap-6 text-sm text-neutral-500">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-8 h-8 rounded-full bg-neutral-200 border-2 border-white flex items-center justify-center text-[10px] font-bold text-neutral-600">
                    U{i}
                  </div>
                ))}
              </div>
              <div className="flex items-center gap-1">
                <Star className="w-4 h-4 fill-primary text-primary" />
                <span className="font-medium text-primary">4.9/5</span>
                <span className="text-muted-foreground">de aprovação</span>
              </div>
            </div>
          </div>

          {/* Graphical/App Column */}
          <div className="reveal opacity-0 relative lg:block">
            <div className="relative z-10 transform transition-transform duration-700 hover:scale-[1.02]">

              {/* Main Glass Card */}
              <div className="glass-card rounded-2xl p-6 relative">
                {/* Fake UI Header */}
                <div className="flex justify-between items-center mb-8 pb-4 border-b border-neutral-100">
                  <div>
                    <h3 className="font-serif text-lg text-primary">Orçamento #2049</h3>
                    <p className="text-xs text-muted-foreground uppercase tracking-wider">Cliente VIP</p>
                  </div>
                  <div className="h-2 w-2 rounded-full bg-green-500 shadow-[0_0_10px_rgb(34,197,94)]" />
                </div>

                {/* Fake UI Body */}
                <div className="space-y-4">
                  <div className="flex justify-between items-center p-4 bg-muted/50 rounded-lg">
                    <div>
                      <p className="font-medium text-primary">Película Cerâmica Pro</p>
                      <p className="text-sm text-muted-foreground">Proteção UV 99%</p>
                    </div>
                    <p className="font-serif text-lg">R$ 1.250,00</p>
                  </div>

                  <div className="flex justify-between items-center p-4 bg-muted/50 rounded-lg">
                    <div>
                      <p className="font-medium text-primary">Instalação Premium</p>
                      <p className="text-sm text-muted-foreground">Garantia vitalícia</p>
                    </div>
                    <p className="font-serif text-lg">Incluso</p>
                  </div>

                  <div className="pt-4 mt-4 border-t border-neutral-100 flex justify-between items-end">
                    <p className="text-sm text-muted-foreground">Total Estimado</p>
                    <p className="heading-md">R$ 1.250,00</p>
                  </div>
                </div>

                {/* Floating Elements for Depth */}
                <div className="absolute -right-8 -top-8 p-4 bg-primary text-primary-foreground rounded-xl shadow-xl animate-scale-in" style={{ animationDelay: '0.2s' }}>
                  <p className="text-xs uppercase tracking-wider opacity-80 mb-1">Lucro Previsto</p>
                  <p className="text-2xl font-serif">R$ 840,00</p>
                </div>
              </div>

              {/* Decorative Backdrop Blob */}
              <div className="absolute -inset-4 bg-gradient-to-tr from-neutral-200 to-transparent rounded-3xl -z-10 opacity-60 blur-xl" />
            </div>
          </div>

        </div>

        {/* Minimal Stats Footer */}
        <div className="reveal opacity-0 mt-32 pt-12 border-t border-neutral-200/50">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
            {stats.map((stat, index) => (
              <div key={index} className="text-left">
                <p className="text-4xl font-serif text-primary mb-2 display-block">{stat.value}</p>
                <div className="h-0.5 w-8 bg-accent mb-2" />
                <p className="text-sm uppercase tracking-widest text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
