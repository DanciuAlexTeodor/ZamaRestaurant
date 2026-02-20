import { Link } from 'react-router-dom';

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      data-testid="footer"
      className="bg-[#050505] border-t border-white/5"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16">
        <div className="flex flex-col items-center">
          {/* Logo */}
          <Link to="/" className="mb-8">
            <img
              src="https://customer-assets.emergentagent.com/job_094896eb-7cc3-4550-9456-926a1b2c3fc6/artifacts/2rsytl8w_Logo-Zama-footer.png"
              alt="Zama Restaurant"
              className="h-20 w-auto object-contain opacity-80 hover:opacity-100 transition-opacity duration-300"
              data-testid="footer-logo"
            />
          </Link>

          {/* Navigation Links */}
          <nav className="flex flex-wrap justify-center gap-8 mb-10">
            {['Home', 'Meniu', 'Contact', 'Recenzii'].map((link) => (
              <Link
                key={link}
                to={link === 'Home' ? '/' : `/${link.toLowerCase()}`}
                data-testid={`footer-link-${link.toLowerCase()}`}
                className="text-sm text-white/50 hover:text-[#c9ab81] uppercase tracking-[0.15em] transition-colors duration-300"
              >
                {link}
              </Link>
            ))}
          </nav>

          {/* Divider */}
          <div className="w-24 h-[1px] bg-[#c9ab81]/30 mb-10" />

          {/* Location Info */}
          <p
            data-testid="footer-location"
            className="text-white/40 text-sm tracking-wide mb-2"
          >
            Cluj-Napoca, România
          </p>

          {/* Tagline */}
          <p className="text-[#c9ab81]/60 text-xs uppercase tracking-[0.2em] mb-10">
            Gust de Transilvania
          </p>

          {/* Copyright */}
          <p
            data-testid="footer-copyright"
            className="text-white/30 text-xs tracking-wide"
          >
            © {currentYear} Zama Restaurant. Toate drepturile rezervate.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
