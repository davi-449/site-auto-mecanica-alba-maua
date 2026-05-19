import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Phone, MapPin, Clock, Menu, X } from 'lucide-react';
import { Button } from './ui/button';
import { cn } from '@/lib/utils';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Serviços', path: '/servicos' },
    { name: 'Contato', path: '/contato' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-white border-b shadow-sm">
      <div className="bg-brand-blue text-white py-2 hidden md:block">
        <div className="container flex justify-between items-center text-sm">
          <div className="flex items-center space-x-4">
            <span className="flex items-center gap-1"><Phone size={14} /> (11) 4555-1558</span>
            <span className="flex items-center gap-1"><MapPin size={14} /> Mauá, SP</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock size={14} /> Seg - Sex: 08:00 - 18:00
          </div>
        </div>
      </div>
      
      <div className="container flex h-20 items-center justify-between">
        <Link to="/" className="flex items-center space-x-2">
          <span className="text-2xl font-bold text-brand-blue">ALBA</span>
          <span className="text-brand-orange font-bold italic text-sm">AUTO MECÂNICA</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={cn(
                "text-sm font-medium transition-colors hover:text-brand-orange",
                location.pathname === link.path ? "text-brand-orange" : "text-brand-blue"
              )}
            >
              {link.name}
            </Link>
          ))}
          <Button asChild variant="brand">
            <a href="https://wa.me/551145551558" target="_blank" rel="noopener noreferrer">
              Agendar Agora
            </a>
          </Button>
        </nav>

        {/* Mobile Nav Toggle */}
        <button 
          className="md:hidden text-brand-blue"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-20 left-0 w-full bg-white border-b shadow-lg animate-in slide-in-from-top duration-300">
          <nav className="flex flex-col p-4 space-y-4">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsMenuOpen(false)}
                className={cn(
                  "text-lg font-semibold p-2 rounded-md",
                  location.pathname === link.path ? "bg-accent text-accent-foreground" : "text-brand-blue"
                )}
              >
                {link.name}
              </Link>
            ))}
            <Button asChild variant="brand" className="w-full">
              <a href="https://wa.me/551145551558" target="_blank" rel="noopener noreferrer">
                WhatsApp
              </a>
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
};

const Footer = () => {
  return (
    <footer className="bg-brand-blue text-white py-12">
      <div className="container grid grid-cols-1 md:grid-cols-3 gap-10">
        <div className="space-y-4">
          <h3 className="text-xl font-bold">Auto Mecânica Alba</h3>
          <p className="text-brand-gray text-sm leading-relaxed">
            Especialistas em mecânica automotiva em Mauá. Qualidade, transparência e o melhor atendimento para você e seu carro.
          </p>
        </div>
        
        <div className="space-y-4">
          <h3 className="text-lg font-semibold">Links Rápidos</h3>
          <ul className="space-y-2 text-sm text-brand-gray font-medium">
            <li><Link to="/" className="hover:text-brand-orange transition-colors">Página Inicial</Link></li>
            <li><Link to="/servicos" className="hover:text-brand-orange transition-colors">Serviços</Link></li>
            <li><Link to="/contato" className="hover:text-brand-orange transition-colors">Contato</Link></li>
          </ul>
        </div>

        <div className="space-y-4">
          <h3 className="text-lg font-semibold">Onde Estamos</h3>
          <div className="flex flex-col space-y-3 text-sm text-brand-gray">
            <span className="flex items-center gap-2"><MapPin size={16} className="text-brand-orange" /> Mauá, São Paulo</span>
            <span className="flex items-center gap-2"><Phone size={16} className="text-brand-orange" /> (11) 4555-1558</span>
            <span className="flex items-center gap-2"><Clock size={16} className="text-brand-orange" /> Seg - Sex: 08:00 - 18:00</span>
          </div>
        </div>
      </div>
      
      <div className="container mt-12 pt-8 border-t border-white/10 text-center text-xs text-brand-gray">
        © {new Date().getFullYear()} Auto Mecânica Alba. Todos os direitos reservados.
      </div>
    </footer>
  );
};

export { Header, Footer };
