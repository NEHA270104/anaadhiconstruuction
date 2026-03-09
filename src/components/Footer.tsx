import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPhone, faEnvelope, faLocationDot } from '@fortawesome/free-solid-svg-icons';
import { faInstagram, faWhatsapp } from '@fortawesome/free-brands-svg-icons';
import { motion } from 'framer-motion';

const Footer = () => {
  return (
    <footer className="relative bg-foreground text-background/80 overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px gold-gradient" />
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-heading font-bold gold-gradient-text mb-4">ANAADHI</h3>
            <p className="text-sm text-background/50 font-body leading-relaxed mb-4">
              Planning | Contracting | Supervision
            </p>
            <p className="text-xs text-background/40 font-body">
              Delivering excellence in construction since inception. Your trusted partner for residential, commercial, and industrial projects.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-semibold text-background mb-4">Quick Links</h4>
            <div className="space-y-2">
              {['Home', 'About', 'Services', 'Projects', 'Contact'].map((item) => (
                <Link
                  key={item}
                  to={item === 'Home' ? '/' : `/${item.toLowerCase()}`}
                  className="block text-sm text-background/50 hover:text-primary transition-colors font-body"
                >
                  {item}
                </Link>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-heading font-semibold text-background mb-4">Services</h4>
            <div className="space-y-2 text-sm text-background/50 font-body">
              <p>Residential Construction</p>
              <p>Commercial Construction</p>
              <p>Industrial PEB</p>
              <p>Renovation & Remodeling</p>
              <p>Architecture & Design</p>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading font-semibold text-background mb-4">Contact</h4>
            <div className="space-y-3 text-sm font-body">
              <a href="tel:+917057099595" className="flex items-center gap-2 text-background/50 hover:text-primary transition-colors">
                <FontAwesomeIcon icon={faPhone} className="text-primary text-xs" />
                +91 705 709 9595
              </a>
              <a href="mailto:anaadhiconstruuction95@gmail.com" className="flex items-center gap-2 text-background/50 hover:text-primary transition-colors">
                <FontAwesomeIcon icon={faEnvelope} className="text-primary text-xs" />
                anaadhiconstruuction95@gmail.com
              </a>
              <div className="flex items-start gap-2 text-background/50">
                <FontAwesomeIcon icon={faLocationDot} className="text-primary text-xs mt-1" />
                <span>Maharashtra, India</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-background/10 text-center">
          <p className="text-xs text-background/30 font-body">
            © {new Date().getFullYear()} ANAADHI CONSTRUUCTION. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
