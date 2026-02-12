import { Mail, Phone, MapPin, Instagram, Facebook, Linkedin } from 'lucide-react';

const footerLinks = [
  {
    title: 'Produto',
    links: [
      { name: 'Funcionalidades', href: '#features' },
      { name: 'Para Empresas', href: '#exclusive-features' },
      { name: 'Benefícios', href: '#benefits' },
      { name: 'Planos', href: '#pricing' },
    ],
  },
  {
    title: 'Suporte',
    links: [
      { name: 'Central de Ajuda', href: '#faq' },
      { name: 'Status do Sistema', href: '#' },
      { name: 'Política de Privacidade', href: '#' },
      { name: 'Termos de Uso', href: '#' },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-neutral-950 text-neutral-400 py-24 border-t border-white/5 font-sans relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="container-premium relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 mb-20">

          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-8">
            <a href="#hero" className="inline-block group">
              <span className="font-serif text-2xl text-white tracking-tight group-hover:text-primary transition-colors duration-300">
                Películas Brasil
              </span>
            </a>

            <p className="body-md leading-relaxed max-w-sm text-neutral-500">
              Transformando a gestão de aplicadores de películas em todo o Brasil.
              Tecnologia de ponta para quem exige excelência.
            </p>

            <div className="flex gap-4">
              {[Instagram, Facebook, Linkedin].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-white hover:text-black hover:border-white transition-all duration-300 group"
                >
                  <Icon className="w-4 h-4 group-hover:scale-110 transition-transform duration-300" />
                </a>
              ))}
            </div>
          </div>

          {/* Links Columns */}
          <div className="lg:col-span-2 lg:col-start-6">
            <h4 className="font-medium text-white text-sm uppercase tracking-widest mb-6">Produto</h4>
            <ul className="space-y-4">
              {footerLinks[0].links.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="text-sm hover:text-primary transition-colors block">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="font-medium text-white text-sm uppercase tracking-widest mb-6">Legal & Ajuda</h4>
            <ul className="space-y-4">
              {footerLinks[1].links.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="text-sm hover:text-primary transition-colors block">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-3">
            <h4 className="font-medium text-white text-sm uppercase tracking-widest mb-6">Contato</h4>
            <ul className="space-y-6">
              <li>
                <a href="mailto:windowfilm.br@gmail.com" className="group flex items-start gap-4 hover:text-white transition-colors">
                  <Mail className="w-5 h-5 text-neutral-600 group-hover:text-primary transition-colors mt-0.5" />
                  <span className="text-sm">windowfilm.br@gmail.com</span>
                </a>
              </li>
              <li>
                <a href="https://wa.me/556599249938" target="_blank" rel="noopener noreferrer" className="group flex items-start gap-4 hover:text-white transition-colors">
                  <Phone className="w-5 h-5 text-neutral-600 group-hover:text-primary transition-colors mt-0.5" />
                  <span className="text-sm">(65) 9924-9938</span>
                </a>
              </li>
              <li className="flex items-start gap-4">
                <MapPin className="w-5 h-5 text-neutral-600 mt-0.5" />
                <span className="text-sm text-neutral-500">
                  Atendendo em todo o território nacional<br />
                  Sede em Cuiabá, MT
                </span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-neutral-600">
          <p>© {new Date().getFullYear()} Películas Brasil. Todos os direitos reservados.</p>

          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-white transition-colors">Desenvolvido com excelência</a>
            <div className="w-1 h-1 rounded-full bg-neutral-800" />
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]" />
              <span className="text-neutral-500">Sistemas Operacionais</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
