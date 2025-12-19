import { Link } from 'react-router-dom';
import { Instagram, Facebook, Mail, Phone, MapPin } from 'lucide-react';
import logoFlorisis from '@/assets/logo-florisis.png';

const Footer = () => {
  return (
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link to="/inicio" className="flex items-center gap-3 mb-4">
              <img src={logoFlorisis} alt="Florísis Design de Festas" className="h-16 w-auto" />
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Transformando momentos em memórias inesquecíveis através de decorações elegantes e personalizadas.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Links Rápidos</h4>
            <nav className="flex flex-col gap-2">
              <Link to="/" className="text-sm text-muted-foreground hover:text-florisis-pink-dark transition-colors">
                Início
              </Link>
              <Link to="/catalogo" className="text-sm text-muted-foreground hover:text-florisis-pink-dark transition-colors">
                Catálogo
              </Link>
              <Link to="/sobre" className="text-sm text-muted-foreground hover:text-florisis-pink-dark transition-colors">
                Sobre Nós
              </Link>
              <Link to="/contato" className="text-sm text-muted-foreground hover:text-florisis-pink-dark transition-colors">
                Contato
              </Link>
            </nav>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Contato</h4>
            <div className="flex flex-col gap-3">
              <a href="tel:+5511989407960" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-florisis-pink-dark transition-colors">
                <Phone className="h-4 w-4" />
                (11) 98940-7960
              </a>
              <a href="mailto:florisisdec@gmail.com" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-florisis-pink-dark transition-colors">
                <Mail className="h-4 w-4" />
                florisisdec@gmail.com
              </a>
              <div className="flex items-start gap-2 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4 mt-0.5 shrink-0" />
                <span>R. Bartolomeu Hidalgo - Parelheiros<br />São Paulo - SP, 04858-380</span>
              </div>
            </div>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Redes Sociais</h4>
            <div className="flex gap-3">
              <a
                href="#"
                className="p-3 rounded-2xl bg-primary hover:bg-florisis-pink-dark transition-colors group"
              >
                <Instagram className="h-5 w-5 text-primary-foreground" />
              </a>
              <a
                href="#"
                className="p-3 rounded-2xl bg-primary hover:bg-florisis-pink-dark transition-colors group"
              >
                <Facebook className="h-5 w-5 text-primary-foreground" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-border">
          <p className="text-center text-sm text-muted-foreground">
            © {new Date().getFullYear()} Florísis Decorações. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
