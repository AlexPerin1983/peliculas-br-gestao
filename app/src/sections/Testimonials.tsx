import { useEffect, useRef } from 'react';
import { Quote, Star } from 'lucide-react';

const testimonials = [
  {
    name: 'Alex Perin',
    role: 'CEO',
    company: 'HD Film',
    text: 'Transformou nossa operação. O tempo economizado em orçamentos agora é investido em expansão. Simplesmente essencial.',
    stars: 5,
  },
  {
    name: 'Carlos Silva',
    role: 'Fundador',
    company: 'Silva Películas',
    text: 'A precisão técnica é incomparável. Clientes ficam impressionados quando apresentamos os relatórios gerados pelo sistema.',
    stars: 5,
  },
  {
    name: 'Marina Oliveira',
    role: 'Gestora',
    company: 'Premium Film',
    text: 'O controle de estoque inteligente eliminou 100% dos nossos desperdícios. O software se pagou na primeira semana.',
    stars: 5,
  },
];

export default function Testimonials() {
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
      id="testimonials"
      ref={sectionRef}
      className="py-32 bg-neutral-950 text-white overflow-hidden relative"
    >
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full opacity-20 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[100px]" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-white/5 rounded-full blur-[80px]" />
      </div>

      <div className="container-premium relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mb-24 mx-auto text-center">
          <span className="reveal opacity-0 text-sm font-medium tracking-widest text-primary uppercase mb-4 block">
            Depoimentos
          </span>
          <h2 className="reveal opacity-0 heading-lg mb-6">
            A escolha dos <span className="italic font-serif text-neutral-400">líderes</span>
          </h2>
          <p className="reveal opacity-0 body-lg text-neutral-400 max-w-2xl mx-auto">
            Junte-se a uma comunidade de elite que está redefinindo o padrão de qualidade no mercado de películas.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-24">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="reveal opacity-0 glass-card bg-white/5 border-white/10 p-8 hover:bg-white/10 transition-colors duration-500 group"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Stars */}
              <div className="flex gap-1 mb-6">
                {[...Array(testimonial.stars)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-primary fill-primary" />
                ))}
              </div>

              {/* Quote */}
              <Quote className="w-8 h-8 text-white/20 mb-6 group-hover:text-primary/50 transition-colors duration-500" />

              {/* Text */}
              <p className="text-neutral-300 text-lg leading-relaxed mb-8 font-serif italic">
                "{testimonial.text}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-4 pt-6 border-t border-white/5">
                <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center text-lg font-medium font-serif text-primary">
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <p className="font-medium text-white">{testimonial.name}</p>
                  <p className="text-xs text-neutral-500 uppercase tracking-wider">{testimonial.role} • {testimonial.company}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Clients/Logos (Abstract representation) */}
        <div className="reveal opacity-0 border-t border-white/10 pt-16">
          <p className="text-center text-sm text-neutral-500 uppercase tracking-widest mb-12">
            Empresas que confiam no Películas Brasil
          </p>
          <div className="flex flex-wrap justify-center gap-12 md:gap-24 opacity-50 grayscale hover:grayscale-0 transition-all duration-700">
            {['Studio Film', 'Elite Auto', 'Prime Glass', 'Solar Tech', 'Master Tint'].map((brand, i) => (
              <span key={i} className="text-xl font-serif font-bold text-white/40 hover:text-white transition-colors cursor-default">
                {brand}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
