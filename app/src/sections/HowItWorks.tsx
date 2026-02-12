import { useEffect, useRef } from 'react';
import { UserPlus, Calculator, Scissors, FileCheck, CalendarCheck, MoveRight, ArrowRight } from 'lucide-react';

const steps = [
  {
    number: '01',
    icon: UserPlus,
    title: 'Onboarding Simplificado',
    description: 'Cadastro inteligente de clientes com preenchimento automático e histórico centralizado.',
  },
  {
    number: '02',
    icon: Calculator,
    title: 'Precificação Precisa',
    description: 'Algoritmos avançados calculam metragem e valores instantaneamente, eliminando erros humanos.',
  },
  {
    number: '03',
    icon: Scissors,
    title: 'Otimização de Recursos',
    description: 'Nossa IA sugere o plano de corte ideal para maximizar o aproveitamento de cada bobina.',
  },
  {
    number: '04',
    icon: FileCheck,
    title: 'Propostas de Elite',
    description: 'Gere documentos em PDF com design premium que valorizam sua marca e serviço.',
  },
  {
    number: '05',
    icon: CalendarCheck,
    title: 'Gestão End-to-End',
    description: 'Do agendamento à execução com registro fotográfico e garantia digital.',
  },
];

export default function HowItWorks() {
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
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    const elements = sectionRef.current?.querySelectorAll('.reveal');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="how-it-works"
      ref={sectionRef}
      className="py-32 bg-neutral-50 overflow-hidden"
    >
      <div className="container-premium">
        {/* Section Header */}
        <div className="max-w-3xl mb-24">
          <span className="reveal opacity-0 text-sm font-medium tracking-widest text-primary uppercase mb-4 block flex items-center gap-2">
            <MoveRight className="w-4 h-4" />
            Fluxo de Trabalho
          </span>
          <h2 className="reveal opacity-0 heading-lg mb-6">
            Complexidade transformada em <span className="italic font-serif text-muted-foreground">simplicidade</span>
          </h2>
          <p className="reveal opacity-0 body-lg text-muted-foreground max-w-2xl">
            Uma jornada fluida projetada para eliminar atritos e acelerar o fechamento de contratos.
          </p>
        </div>

        {/* Steps Timeline */}
        <div className="relative">
          {/* Connecting Line (Desktop) */}
          <div className="hidden lg:block absolute top-12 left-0 w-full h-[1px] bg-neutral-200" />

          <div className="grid lg:grid-cols-5 gap-12 lg:gap-6 relative z-10">
            {steps.map((step, index) => {
              const Icon = step.icon;

              return (
                <div
                  key={index}
                  className="reveal opacity-0 group"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="relative">
                    {/* Icon Circle */}
                    <div className="w-24 h-24 bg-white rounded-full border border-neutral-100 flex items-center justify-center mb-8 relative z-10 group-hover:border-primary/30 group-hover:shadow-lg group-hover:shadow-primary/5 transition-all duration-500 mx-auto lg:mx-0">
                      <div className="absolute top-0 right-0 bg-neutral-900 text-white text-[10px] font-bold px-2 py-1 rounded-full -mt-2 -mr-2">
                        {step.number}
                      </div>
                      <Icon className="w-8 h-8 text-neutral-400 group-hover:text-primary transition-colors duration-500" strokeWidth={1.5} />
                    </div>

                    {/* Content */}
                    <div className="text-center lg:text-left">
                      <h3 className="heading-sm mb-3 group-hover:text-primary transition-colors duration-300">
                        {step.title}
                      </h3>
                      <p className="body-sm text-muted-foreground leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Call to Action Area */}
        <div className="reveal opacity-0 mt-32 grid lg:grid-cols-2 gap-16 items-center bg-white rounded-3xl p-12 border border-neutral-100 shadow-xl shadow-neutral-200/50">
          <div>
            <h3 className="heading-md mb-6">
              Pronto para elevar o nível?
            </h3>
            <p className="body-lg text-muted-foreground mb-10">
              Experimente a plataforma que está definindo o novo padrão de profissionalismo no mercado de películas.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="https://peliculas-br-testes.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-premium"
              >
                Iniciar Teste Gratuito
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#pricing"
                className="btn-secondary-premium justify-center"
              >
                Ver Planos
              </a>
            </div>
          </div>

          <div className="relative h-64 lg:h-full min-h-[300px] w-full bg-neutral-100 rounded-2xl overflow-hidden group">
            {/* Abstract UI Representation */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-3/4 h-3/4 bg-white shadow-2xl rounded-xl border border-neutral-200 p-6 transform rotate-3 group-hover:rotate-0 transition-transform duration-700">
                <div className="flex items-center gap-4 mb-6 border-b border-neutral-100 pb-4">
                  <div className="w-12 h-12 bg-neutral-100 rounded-full" />
                  <div className="space-y-2">
                    <div className="w-32 h-3 bg-neutral-100 rounded-full" />
                    <div className="w-20 h-2 bg-neutral-50 rounded-full" />
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="w-full h-8 bg-neutral-50 rounded-lg" />
                  <div className="w-full h-8 bg-neutral-50 rounded-lg" />
                  <div className="w-2/3 h-8 bg-neutral-100 rounded-lg" />
                </div>
                <div className="mt-6 flex justify-end">
                  <div className="w-24 h-8 bg-primary rounded-lg" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
