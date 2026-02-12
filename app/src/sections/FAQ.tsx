import { useEffect, useRef, useState } from 'react';
import { Plus, Minus, MessageCircle, ArrowRight } from 'lucide-react';

const faqs = [
  {
    question: 'Como o Películas Brasil se diferencia de planilhas?',
    answer: 'Planilhas são estáticas e propensas a erro. Nossa plataforma é um ecossistema vivo que automatiza cálculos complexos, gerencia estoque em tempo real e projeta uma imagem profissional que justifica cobrar mais pelos seus serviços.',
  },
  {
    question: 'Preciso de internet para utilizar?',
    answer: 'Sim. Para garantir que seus dados estejam sempre seguros, sincronizados entre dispositivos e acessíveis de qualquer lugar, nossa infraestrutura opera 100% na nuvem com backups automáticos.',
  },
  {
    question: 'O otimizador de cortes realmente gera economia?',
    answer: 'Absolutamente. Nossos algoritmos analisam milhares de combinações possíveis em segundos para encontrar o arranjo mais eficiente. Clientes relatam uma redução média de 20-30% no desperdício de material já no primeiro mês.',
  },
  {
    question: 'Posso personalizar os orçamentos com minha marca?',
    answer: 'Totalmente. O sistema permite upload do seu logo, configuração das cores da sua identidade visual e personalização dos termos de garantia, gerando PDFs que reforçam a autoridade da sua empresa.',
  },
  {
    question: 'Existe fidelidade ou multa de cancelamento?',
    answer: 'Nenhuma. Acreditamos na liberdade e na qualidade do nosso produto. Você pode cancelar sua assinatura a qualquer momento com um clique, sem burocracia ou letras miúdas.',
  },
  {
    question: 'Como funciona o suporte?',
    answer: 'Nosso time é formado por especialistas que entendem do seu negócio. Oferecemos suporte prioritário via WhatsApp para assinantes Pro e atendimento ágil por email para todos os usuários.',
  },
];

export default function FAQ() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [openIndex, setOpenIndex] = useState<number | null>(0);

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
      id="faq"
      ref={sectionRef}
      className="py-32 bg-neutral-50"
    >
      <div className="container-premium max-w-4xl">
        {/* Section Header */}
        <div className="mb-20 text-center">
          <span className="reveal opacity-0 text-sm font-medium tracking-widest text-primary uppercase mb-4 block">
            Dúvidas Comuns
          </span>
          <h2 className="reveal opacity-0 heading-lg mb-6">
            Entenda por que somos a <span className="italic font-serif text-muted-foreground">escolha certa</span>
          </h2>
        </div>

        {/* FAQ List */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className={`reveal opacity-0 group rounded-2xl transition-all duration-300 ${openIndex === index
                  ? 'bg-white shadow-xl shadow-neutral-200/40'
                  : 'bg-white/50 hover:bg-white border border-transparent hover:border-neutral-100 hover:shadow-lg hover:shadow-neutral-100'
                }`}
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between p-6 text-left"
              >
                <span className={`heading-sm text-lg transition-colors duration-300 ${openIndex === index ? 'text-primary' : 'text-neutral-900 group-hover:text-primary'
                  }`}>
                  {faq.question}
                </span>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${openIndex === index
                    ? 'bg-primary text-white rotate-180'
                    : 'bg-neutral-100 text-neutral-400 group-hover:bg-primary/10 group-hover:text-primary'
                  }`}>
                  {openIndex === index ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                </div>
              </button>

              <div
                className={`grid transition-[grid-template-rows] duration-300 ease-out ${openIndex === index ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
              >
                <div className="overflow-hidden">
                  <div className="px-6 pb-6 pt-0 text-muted-foreground body-md leading-relaxed border-t border-dashed border-neutral-100 mt-2 pt-4">
                    {faq.answer}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Contact CTA */}
        <div className="reveal opacity-0 mt-24">
          <div className="glass-card bg-neutral-950 rounded-3xl p-12 text-center relative overflow-hidden group">
            {/* Decorative Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-primary/20 rounded-full blur-[80px] group-hover:bg-primary/30 transition-all duration-700" />

            <div className="relative z-10">
              <div className="w-16 h-16 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center mx-auto mb-8 border border-white/10 group-hover:scale-110 transition-transform duration-500">
                <MessageCircle className="w-8 h-8 text-white" strokeWidth={1.5} />
              </div>
              <h3 className="heading-md text-white mb-4">
                Ainda tem alguma pergunta?
              </h3>
              <p className="body-lg text-neutral-400 mb-10 max-w-xl mx-auto">
                Nossa equipe de especialistas está pronta para esclarecer qualquer detalhe técnico ou comercial.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="https://wa.me/556599249938"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-premium"
                >
                  Falar com Especialista
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href="mailto:windowfilm.br@gmail.com"
                  className="px-8 py-4 rounded-xl text-sm font-bold uppercase tracking-widest text-white border border-white/10 hover:bg-white/5 transition-all duration-300"
                >
                  Enviar Email
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
