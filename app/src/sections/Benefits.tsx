import { useEffect, useRef } from 'react';
import { TrendingUp, Clock, Shield, Zap, Check, ArrowUpRight } from 'lucide-react';

const benefits = [
  {
    icon: TrendingUp,
    title: 'Lucratividade Expandida',
    description: 'Nossos algoritmos de otimização reduzem o desperdício de material em até 62%, transformando retalhos em lucro líquido.',
    stat: '+62%',
    statLabel: 'Margem de Lucro',
  },
  {
    icon: Clock,
    title: 'Eficiência Temporal',
    description: 'Automatize cálculos complexos e geração de propostas. O que levava horas, agora leva segundos.',
    stat: '10x',
    statLabel: 'Mais Rápido',
  },
  {
    icon: Shield,
    title: 'Autoridade & Confiança',
    description: 'Apresente-se como uma empresa de elite com orçamentos em PDF detalhados e visualmente impecáveis.',
    stat: '100%',
    statLabel: 'Profissionalismo',
  },
  {
    icon: Zap,
    title: 'Mobilidade Total',
    description: 'Seu escritório está onde você estiver. Acesse dados, clientes e estoque de qualquer dispositivo, a qualquer momento.',
    stat: '24/7',
    statLabel: 'Disponibilidade',
  },
];

const features = [
  'Cálculo de orçamentos ilimitados',
  'Otimizador de cortes inteligente',
  'Controle de estoque completo',
  'Geração de PDFs profissionais',
  'Agenda de serviços integrada',
  'QR Code para garantias',
  'Cadastro de clientes CRM',
  'Relatórios de BI e análises',
  'Suporte técnico premium',
  'Atualizações contínuas',
];

export default function Benefits() {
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
      id="benefits"
      ref={sectionRef}
      className="py-32 bg-white overflow-hidden relative"
    >
      <div className="container-premium relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mb-24">
          <span className="reveal opacity-0 text-sm font-medium tracking-widest text-primary uppercase mb-4 block flex items-center gap-2">
            <Zap className="w-4 h-4" />
            Vantagem Competitiva
          </span>
          <h2 className="reveal opacity-0 heading-lg mb-6">
            Por que os melhores <span className="italic font-serif text-muted-foreground">escolhem</span> o Películas Brasil?
          </h2>
          <p className="reveal opacity-0 body-lg text-muted-foreground max-w-2xl">
            Não é apenas um software. É uma infraestrutura completa de crescimento para empresas que desejam liderar o mercado.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-32">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;

            return (
              <div
                key={index}
                className="reveal opacity-0 group p-8 border border-neutral-100 rounded-2xl hover:border-primary/20 hover:shadow-lg hover:shadow-primary/5 transition-all duration-500 bg-white"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-start justify-between mb-8">
                  <div className="w-14 h-14 bg-neutral-50 rounded-xl flex items-center justify-center group-hover:bg-primary/10 transition-colors duration-500">
                    <Icon className="w-6 h-6 text-neutral-600 group-hover:text-primary transition-colors" strokeWidth={1.5} />
                  </div>
                  <div className="text-right">
                    <p className="text-4xl font-serif font-medium text-neutral-900 group-hover:text-primary transition-colors duration-500">{benefit.stat}</p>
                    <p className="text-xs uppercase tracking-wider text-neutral-400 mt-1">{benefit.statLabel}</p>
                  </div>
                </div>

                <h3 className="heading-md mb-4 text-neutral-900 group-hover:text-primary transition-colors duration-300">
                  {benefit.title}
                </h3>
                <p className="body-md text-neutral-500 leading-relaxed group-hover:text-neutral-600 transition-colors">
                  {benefit.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Feature List */}
        <div className="reveal opacity-0 relative overflow-hidden rounded-3xl bg-neutral-950 text-white">
          <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary/10 to-transparent pointer-events-none" />

          <div className="relative z-10 p-12 md:p-20 grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h3 className="heading-md mb-6 text-white">
                O ecossistema completo para sua empresa
              </h3>
              <p className="text-neutral-400 body-lg mb-10 max-w-md">
                Centralize toda sua operação em uma única plataforma inteligente, desenhada para eliminar o caos e escalar seus resultados.
              </p>

              <a
                href="https://peliculas-br-testes.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-premium bg-white text-black hover:bg-neutral-200 border-none w-max"
              >
                Começar Gratuitamente
                <ArrowUpRight className="w-4 h-4 ml-2" />
              </a>
            </div>

            <div>
              <ul className="grid sm:grid-cols-2 gap-y-4 gap-x-8">
                {features.map((feature, index) => (
                  <li key={index} className="flex items-center gap-3 group">
                    <div className="w-6 h-6 rounded-full bg-white/5 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors duration-300">
                      <Check className="w-3 h-3 text-white/50 group-hover:text-primary transition-colors" />
                    </div>
                    <span className="text-sm text-neutral-300 font-medium group-hover:text-white transition-colors">
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
