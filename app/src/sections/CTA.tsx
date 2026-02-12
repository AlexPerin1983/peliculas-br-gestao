import { useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';

export default function CTA() {
  const sectionRef = useRef<HTMLDivElement>(null);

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

    const elements = sectionRef.current?.querySelectorAll('.reveal');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-32 bg-white relative overflow-hidden"
    >
      <div className="container-premium">
        <div className="reveal opacity-0 w-full relative rounded-3xl overflow-hidden">
          {/* Background Image/Gradient */}
          <div className="absolute inset-0 bg-neutral-950">
            <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-bl from-neutral-900 to-black opacity-80" />
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[100px] opacity-20" />
          </div>

          <div className="relative z-10 px-8 py-20 md:p-24 text-center">
            {/* Headline */}
            <h2 className="heading-lg text-white mb-6 max-w-4xl mx-auto">
              Sua jornada para a <span className="italic font-serif text-neutral-400">excelência</span> começa aqui
            </h2>

            {/* Subheadline */}
            <p className="body-lg text-neutral-400 mb-12 max-w-2xl mx-auto">
              Não deixe dinheiro na mesa com cálculos manuais e gestão amadora.
              Profissionalize seu negócio hoje mesmo.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <a
                href="https://peliculas-br-testes.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-premium text-base px-8 py-4"
              >
                Começar Teste Gratuito
                <ArrowRight className="w-5 h-5" />
              </a>
              <p className="text-sm text-neutral-500 uppercase tracking-widest hidden sm:block">
                ou
              </p>
              <a
                href="#pricing"
                className="text-white hover:text-primary transition-colors font-medium text-sm uppercase tracking-widest border-b border-transparent hover:border-primary pb-1"
              >
                Ver Planos Disponíveis
              </a>
            </div>

            {/* Trust Indicators */}
            <div className="mt-16 pt-10 border-t border-white/5 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
              {[
                'Sem Cartão de Crédito',
                'Setup Instantâneo',
                'Suporte Humanizado',
                'Cancelamento Fácil'
              ].map((item, i) => (
                <div key={i} className="flex items-center justify-center gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                  <span className="text-sm text-neutral-400 font-medium">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
