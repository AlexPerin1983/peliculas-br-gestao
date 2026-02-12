import { useEffect, useRef } from 'react';
import {
  Calculator,
  Scissors,
  Package, // Replaced Box with Package as Box might not be in lucide-react or different name
  FileText,
  Calendar,
  QrCode,
  Users,
  BarChart3,
  ArrowRight
} from 'lucide-react';

const features = [
  {
    icon: Calculator,
    title: 'Cálculo de Precisão',
    description: 'Algoritmos avançados que eliminam erros manuais. Orçamentos exatos em segundos.',
    seoText: 'software para orçamento de insulfilm'
  },
  {
    icon: Scissors,
    title: 'Otimização de Corte',
    description: 'Reduza o desperdício em até 62%. Inteligência artificial aplicada ao aproveitamento de material.',
    seoText: 'otimizador de corte para insulfilm'
  },
  {
    icon: Package,
    title: 'Controle de Estoque',
    description: 'Gestão granular de bobinas e retalhos. Visibilidade total do seu inventário em tempo real.',
    seoText: 'controle de estoque para aplicadores'
  },
  {
    icon: FileText,
    title: 'Propostas Premium',
    description: 'Impressione seus clientes com orçamentos em PDF com design profissional e personalizável.',
    seoText: 'gerar pdf de orçamento insulfilm'
  },
  {
    icon: Calendar,
    title: 'Agenda Inteligente',
    description: 'Organização automática de serviços e prazos. Nunca mais perca um compromisso.',
    seoText: 'agenda para aplicadores de insulfilm'
  },
  {
    icon: QrCode,
    title: 'Garantia Digital',
    description: 'Selo de qualidade com verificação via QR Code. Segurança e confiança para seus clientes.',
    seoText: 'qr code garantia insulfilm'
  },
  {
    icon: Users,
    title: 'CRM Integrado',
    description: 'Mantenha o histórico completo de cada cliente. Fidelização através da organização.',
    seoText: 'gestão de clientes para window film'
  },
  {
    icon: BarChart3,
    title: 'Analytics',
    description: 'Dados que direcionam decisões. Relatórios detalhados sobre o desempenho do seu negócio.',
    seoText: 'relatórios para aplicadores de insulfilm'
  },
];

export default function Features() {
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
      id="features"
      ref={sectionRef}
      className="py-32 bg-white relative overflow-hidden"
    >
      <div className="container-premium relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mb-24">
          <span className="reveal opacity-0 text-sm font-medium tracking-widest text-primary uppercase mb-4 block">
            Funcionalidades
          </span>
          <h2 className="reveal opacity-0 heading-lg mb-6 text-neutral-900">
            Ferramentas desenhadas para a <span className="italic font-serif text-neutral-400">excelência</span>
          </h2>
          <p className="reveal opacity-0 body-lg text-neutral-500 max-w-2xl">
            Uma suíte completa de ferramentas desenvolvidas especificamente para elevar o nível profissional do seu negócio de window film.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-px bg-neutral-100 border border-neutral-100 rounded-2xl overflow-hidden">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <div
                key={index}
                className="reveal opacity-0 group bg-white p-10 hover:bg-neutral-50/50 transition-colors duration-500 relative"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                {/* SEO Hidden Text */}
                <span className="sr-only">{feature.seoText}</span>

                {/* Hover Accent */}
                <div className="absolute top-0 left-0 w-full h-1 bg-primary transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />

                {/* Icon */}
                <div className="w-12 h-12 rounded-xl bg-neutral-50 flex items-center justify-center mb-8 text-neutral-400 group-hover:text-primary group-hover:bg-primary/5 transition-all duration-500">
                  <Icon className="w-6 h-6" strokeWidth={1.5} />
                </div>

                {/* Content */}
                <h3 className="heading-sm text-lg text-neutral-900 mb-4 group-hover:text-primary transition-colors duration-300">
                  {feature.title}
                </h3>
                <p className="body-md text-neutral-500 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="reveal opacity-0 mt-20 text-center">
          <a
            href="https://peliculas-br-testes.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 text-neutral-900 font-medium hover:text-primary transition-colors uppercase tracking-widest text-xs border-b border-neutral-200 pb-1 hover:border-primary"
          >
            Explorar todas as funcionalidades
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
