import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { name: 'Funcionalidades', href: '#features' },
  { name: 'Exclusivas', href: '#exclusive-features' },
  { name: 'Benefícios', href: '#benefits' },
  { name: 'Preços', href: '#pricing' },
  { name: 'FAQ', href: '#faq' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 border-b ${isScrolled
        ? 'bg-white/80 backdrop-blur-xl border-neutral-200/50 py-2'
        : 'bg-transparent border-transparent py-4'
        }`}
    >
      <div className="container-premium">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a href="#hero" className="flex items-center gap-3 group">
            <div className="w-10 h-10 bg-primary text-primary-foreground rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-105 group-hover:rotate-3 shadow-lg shadow-black/5">
              <span className="font-serif text-lg font-bold italic">P</span>
            </div>
            <span className="font-serif text-lg font-medium text-primary tracking-tight">
              Películas Brasil
            </span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-10">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors hover:font-semibold"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="hidden lg:flex items-center gap-6">
            <a
              href="https://peliculas-br-testes.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-primary hover:opacity-70 transition-opacity"
            >
              Entrar
            </a>
            <a
              href="https://peliculas-br-testes.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-premium !py-3 !px-6 !text-xs uppercase tracking-widest"
            >
              Começar Grátis
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg text-primary hover:bg-neutral-100 transition-colors"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden fixed inset-x-0 top-[70px] bg-white transition-all duration-500 overflow-hidden border-b border-neutral-100 shadow-2xl ${isMobileMenuOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'
          }`}
      >
        <div className="container-premium py-8 space-y-6">
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-lg font-serif text-primary border-b border-neutral-50 pb-2"
              >
                {link.name}
              </a>
            ))}
          </div>
          <div className="pt-6 grid gap-4">
            <a
              href="https://peliculas-br-testes.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-center text-sm font-medium text-muted-foreground"
            >
              Entrar na conta
            </a>
            <a
              href="https://peliculas-br-testes.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-premium w-full justify-center"
            >
              Começar Agora
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}

