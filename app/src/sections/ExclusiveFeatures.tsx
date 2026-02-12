import { useEffect, useRef } from 'react';
import {
  Brain,
  ScanLine,
  Building2,
  Camera,
  Mic,
  FileText,
  QrCode,
  TrendingUp,
  Zap,
  Check
} from 'lucide-react';

const exclusiveFeatures = [
  {
    icon: Brain,
    title: 'Cadastro via Inteligência Artificial',
    subtitle: 'Extração de Dados',
    description: 'Abandone a digitação manual. Nossa IA processa fotos de documentos, mensagens de áudio ou texto simples, preenchendo cadastros complexos em milissegundos.',
    highlights: [
      'OCR de alta precisão',
      'Transcrição de voz natural',
      'Interpretação de contexto',
      'Zero fricção no onboarding',
    ],
  },
  {
    icon: ScanLine,
    title: 'Rastreamento de Material',
    subtitle: 'Gestão de Ativos',
    description: 'Um sistema revolucionário de identificação de retalhos. Saiba exatamente a marca, tipo, medida e localização de cada centímetro de película em seu estoque.',
    highlights: [
      'Identificação via QR Code',
      'Cálculo automático de área',
      'Histórico de procedência',
      'Redução de perdas de 60%',
    ],
  },
  {
    icon: Building2,
    title: 'Ecossistema de Sementes',
    subtitle: 'Crescimento Viral',
    description: 'Transforme cada serviço em um ponto de venda autônomo. Gere códigos exclusivos para condomínios que permitem aos vizinhos solicitarem o mesmo padrão de serviço.',
    highlights: [
      'Marketing contextual',
      'Prova social automatizada',
      'Facilidade de recontratação',
      'Expansão orgânica',
    ],
  },
];

export default function ExclusiveFeatures() {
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
      id="exclusive-features"
      ref={sectionRef}
      className="py-32 bg-white overflow-hidden"
    >
      <div className="container-premium">
        {/* Section Header */}
        <div className="max-w-3xl mb-24">
          <span className="reveal opacity-0 text-sm font-medium tracking-widest text-primary uppercase mb-4 block flex items-center gap-2">
            <Zap className="w-4 h-4" />
            Tecnologia Exclusiva
          </span>
          <h2 className="reveal opacity-0 heading-lg mb-6">
            Inovação que define o <span className="italic font-serif text-muted-foreground">futuro</span>
          </h2>
          <p className="reveal opacity-0 body-lg text-muted-foreground max-w-2xl">
            Recursos proprietários desenvolvidos para colocar sua empresa anos à frente da concorrência.
          </p>
        </div>

        {/* Features */}
        <div className="space-y-32">
          {exclusiveFeatures.map((feature, index) => {
            const Icon = feature.icon;
            const isReversed = index % 2 === 1;

            return (
              <div
                key={index}
                className="reveal opacity-0 group"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className={`grid lg:grid-cols-2 gap-16 lg:gap-24 items-center ${isReversed ? '' : ''}`}>

                  {/* Content */}
                  <div className={`${isReversed ? 'lg:order-2' : ''}`}>
                    <div className="flex items-center gap-4 mb-6">
                      <div className="w-12 h-12 bg-neutral-100 rounded-full flex items-center justify-center group-hover:bg-primary/10 transition-colors duration-500">
                        <Icon className="w-6 h-6 text-neutral-900 group-hover:text-primary transition-colors" strokeWidth={1.5} />
                      </div>
                      <span className="text-sm font-medium text-muted-foreground uppercase tracking-widest">{feature.subtitle}</span>
                    </div>

                    <h3 className="heading-md mb-6">{feature.title}</h3>

                    <p className="body-lg text-muted-foreground mb-8">
                      {feature.description}
                    </p>

                    <ul className="space-y-4">
                      {feature.highlights.map((highlight, hIndex) => (
                        <li key={hIndex} className="flex items-center gap-3">
                          <div className="w-6 h-6 rounded-full border border-neutral-200 flex items-center justify-center flex-shrink-0 group-hover:border-primary/50 transition-colors">
                            <Check className="w-3 h-3 text-primary" />
                          </div>
                          <span className="text-neutral-700 font-medium">{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Visual */}
                  <div className={`${isReversed ? 'lg:order-1' : ''} relative`}>
                    <div className="absolute inset-0 bg-gradient-to-tr from-primary/5 to-transparent rounded-3xl transform rotate-3 scale-95 opacity-0 group-hover:opacity-100 transition-all duration-700" />

                    <div className="glass-card rounded-2xl p-8 relative z-10 transform transition-transform duration-700 group-hover:-translate-y-2">
                      {index === 0 && (
                        /* IA Demo */
                        <div className="space-y-6">
                          <div className="flex items-center gap-4 border-b border-neutral-100 pb-4">
                            <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                              <Brain className="w-5 h-5 text-primary" />
                            </div>
                            <div>
                              <p className="text-sm font-semibold text-foreground">Assistente Neural</p>
                              <p className="text-xs text-muted-foreground">Processando dados não-estruturados...</p>
                            </div>
                          </div>

                          <div className="grid grid-cols-3 gap-3">
                            {[{ icon: Camera, label: 'Imagem' }, { icon: Mic, label: 'Voz' }, { icon: FileText, label: 'Texto' }].map((item, i) => (
                              <div key={i} className="py-4 px-2 bg-neutral-50 rounded-xl border border-neutral-100 flex flex-col items-center gap-2 hover:border-primary/30 transition-colors">
                                <item.icon className="w-5 h-5 text-neutral-400" />
                                <span className="text-xs font-medium text-neutral-500">{item.label}</span>
                              </div>
                            ))}
                          </div>

                          <div className="bg-neutral-900 rounded-xl p-5 text-white shadow-xl">
                            <div className="flex items-center justify-between mb-4">
                              <span className="text-xs font-medium text-neutral-400 uppercase tracking-wider">Resultado</span>
                              <Check className="w-4 h-4 text-green-400" />
                            </div>
                            <div className="space-y-2 font-mono text-sm opacity-90">
                              <p><span className="text-neutral-500">{'>'}</span> Cliente: <span className="text-white">João Silva</span></p>
                              <p><span className="text-neutral-500">{'>'}</span> Veículo: <span className="text-white">Honda Civic 2024</span></p>
                              <p><span className="text-neutral-500">{'>'}</span> Serviço: <span className="text-white">Kit Premium G5</span></p>
                            </div>
                          </div>
                        </div>
                      )}

                      {index === 1 && (
                        /* Material Demo */
                        <div className="space-y-6">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <div className="p-2 bg-neutral-100 rounded-lg">
                                <ScanLine className="w-5 h-5 text-neutral-600" />
                              </div>
                              <span className="font-medium text-sm">Material #8492</span>
                            </div>
                            <span className="px-2 py-1 bg-green-100 text-green-700 text-xs font-medium rounded-full">Disponível</span>
                          </div>

                          <div className="p-6 bg-neutral-50 rounded-xl border border-dashed border-neutral-300 flex items-center justify-center">
                            <QrCode className="w-24 h-24 text-neutral-800 opacity-80" strokeWidth={1} />
                          </div>

                          <div className="grid grid-cols-2 gap-3">
                            <div className="bg-white p-3 rounded-lg border border-neutral-100 shadow-sm">
                              <p className="text-xs text-muted-foreground mb-1">Dimensões</p>
                              <p className="font-medium text-foreground">1.52m x 0.85m</p>
                            </div>
                            <div className="bg-white p-3 rounded-lg border border-neutral-100 shadow-sm">
                              <p className="text-xs text-muted-foreground mb-1">Aproveitamento</p>
                              <p className="font-medium text-foreground">94% Otimizado</p>
                            </div>
                          </div>
                        </div>
                      )}

                      {index === 2 && (
                        /* Sementes Demo */
                        <div className="space-y-6">
                          <div className="flex items-center gap-4">
                            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-primary to-secondary flex items-center justify-center text-white font-bold font-serif">
                              C
                            </div>
                            <div>
                              <p className="font-medium text-foreground">Condomínio Alphaville</p>
                              <div className="flex items-center gap-1 text-xs text-green-600">
                                <TrendingUp className="w-3 h-3" />
                                <span>Alta demanda detectada</span>
                              </div>
                            </div>
                          </div>

                          <div className="grid grid-cols-3 gap-0 border border-neutral-200 rounded-xl overflow-hidden divide-x divide-neutral-200">
                            {[
                              { val: '42', label: 'Unidades' },
                              { val: '18', label: 'Leads' },
                              { val: '12', label: 'Vendas' }
                            ].map((stat, i) => (
                              <div key={i} className="p-4 bg-neutral-50 text-center hover:bg-white transition-colors">
                                <p className="text-xl font-bold text-neutral-900">{stat.val}</p>
                                <p className="text-[10px] uppercase tracking-wider text-neutral-500">{stat.label}</p>
                              </div>
                            ))}
                          </div>

                          <div className="bg-primary/5 border border-primary/20 rounded-xl p-4 flex items-center gap-3">
                            <div className="p-2 bg-primary/20 rounded-full">
                              <Zap className="w-4 h-4 text-primary-dark" />
                            </div>
                            <div>
                              <p className="text-sm font-medium text-primary-dark">Receita Projetada</p>
                              <p className="text-lg font-bold text-neutral-900">R$ 15.600,00</p>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
