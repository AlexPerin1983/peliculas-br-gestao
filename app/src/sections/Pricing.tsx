import { useEffect, useRef } from 'react';
import { Check, Star } from 'lucide-react';

const plans = [
  {
    name: 'Starter',
    price: '39',
    period: '/mês',
    description: 'A porta de entrada para a profissionalização do seu negócio.',
    popular: false,
    features: [
      'Até 50 orçamentos/mês',
      'Otimizador de cortes básico',
      'Gestão de clientes',
      'PDFs padrão',
      'Suporte por email',
    ],
    cta: 'Começar Agora',
    href: 'https://peliculas-br-testes.vercel.app/',
  },
  {
    name: 'Pro',
    price: '59',
    period: '/mês',
    description: 'A escolha definitiva para quem busca escala e alta performance.',
    popular: true,
    features: [
      'Orçamentos ilimitados',
      'Otimizador de cortes avançado',
      'Gestão completa (CRM + Estoque)',
      'PDFs personalizáveis (Logo)',
      'Múltiplos usuários',
      'Suporte prioritário WhatsApp',
      'Acesso antecipado a novas features',
    ],
    cta: 'Assinar Plano Pro',
    href: 'https://peliculas-br-testes.vercel.app/',
  },
];

export default function Pricing() {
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
      id="pricing"
      ref={sectionRef}
      className="py-32 bg-neutral-950 text-white relative overflow-hidden"
    >
      {/* Background Ambience */}
      <div className="absolute top-0 left-0 w-full h-full opacity-30 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/10 rounded-full blur-[120px]" />
      </div>

      <div className="container-premium relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-24">
          <span className="reveal opacity-0 text-sm font-medium tracking-widest text-primary uppercase mb-4 block">
            Investimento
          </span>
          <h2 className="reveal opacity-0 heading-lg mb-6">
            Valor imperceptível, retorno <span className="italic font-serif text-neutral-400">imediato</span>
          </h2>
          <p className="reveal opacity-0 body-lg text-neutral-400 max-w-2xl mx-auto">
            Escolha o plano que melhor se adapta ao estágio atual da sua empresa.
            Sem fidelidade, cancele quando quiser.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto items-center">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`reveal opacity-0 relative p-10 rounded-3xl border transition-all duration-500 ${plan.popular
                  ? 'bg-white/5 border-primary/30 shadow-2xl shadow-primary/10 scale-105 z-10'
                  : 'bg-transparent border-white/10 hover:bg-white/5 hover:border-white/20'
                }`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {plan.popular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-black text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full flex items-center gap-1 shadow-lg shadow-primary/20">
                  <Star className="w-3 h-3 fill-black" />
                  Mais Escolhido
                </div>
              )}

              {/* Plan Header */}
              <div className="mb-8 text-center">
                <h3 className="font-serif text-2xl text-white mb-2">
                  {plan.name}
                </h3>
                <div className="flex items-center justify-center gap-1 mb-4">
                  <span className="text-sm text-neutral-400">R$</span>
                  <span className="text-5xl font-medium text-white tracking-tight">
                    {plan.price}
                  </span>
                  <span className="text-neutral-500 self-end mb-1">
                    {plan.period}
                  </span>
                </div>
                <p className="text-sm text-neutral-400 leading-relaxed max-w-xs mx-auto">
                  {plan.description}
                </p>
              </div>

              {/* Separator */}
              <div className="w-full h-px bg-white/10 mb-8" />

              {/* Features */}
              <ul className="space-y-4 mb-10">
                {plan.features.map((feature, fIndex) => (
                  <li key={fIndex} className="flex items-start gap-4">
                    <Check className={`w-5 h-5 flex-shrink-0 ${plan.popular ? 'text-primary' : 'text-neutral-500'}`} />
                    <span className={`text-sm ${plan.popular ? 'text-white' : 'text-neutral-300'}`}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              {/* CTA Button */}
              <a
                href={plan.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`block w-full text-center py-4 rounded-xl text-sm font-bold uppercase tracking-widest transition-all duration-300 ${plan.popular
                    ? 'bg-primary text-black hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/20'
                    : 'bg-white/10 text-white hover:bg-white/20'
                  }`}
              >
                {plan.cta}
              </a>
            </div>
          ))}
        </div>

        {/* Guarantee / Trust */}
        <div className="reveal opacity-0 mt-24 text-center">
          <p className="text-sm text-neutral-500 mb-8 uppercase tracking-widest">
            Garantia Incondicional de 7 Dias
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
            <div className="flex flex-col items-center gap-2">
              <span className="text-2xl font-serif text-white">4.9/5</span>
              <span className="text-xs text-neutral-500">Avaliação Média</span>
            </div>
            <div className="w-px h-8 bg-white/10 hidden sm:block" />
            <div className="flex flex-col items-center gap-2">
              <span className="text-2xl font-serif text-white">+500</span>
              <span className="text-xs text-neutral-500">Empresas Ativas</span>
            </div>
            <div className="w-px h-8 bg-white/10 hidden sm:block" />
            <div className="flex flex-col items-center gap-2">
              <span className="text-2xl font-serif text-white">SSL</span>
              <span className="text-xs text-neutral-500">Pagamento Seguro</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
