import { Link } from 'react-router-dom';
import { Github, Linkedin, Mail, MapPin, Phone } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-sand/60 bg-charcoal text-ivory/90">
      <div className="luxury-container py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-5">
          {/* Brand Introduction */}
          <div className="lg:col-span-2">
            <Link to="/" className="font-serif text-2xl tracking-[0.22em] text-ivory">
              CASA LUXE
            </Link>
            <p className="mt-2 text-[11px] uppercase tracking-[0.2em] text-sand">
              Elevate Everyday Living
            </p>
            <p className="mt-4 max-w-sm text-xs leading-relaxed text-ivory/70">
              A Scandinavian and Japandi inspired furniture and home décor storefront showcasing
              warm natural materials, timeless proportions, and interactive interior tools.
              All products, prices, and orders are demonstration portfolio content.
            </p>
            <div className="mt-6 space-y-2 text-xs text-ivory/75">
              <p className="flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 text-sand" aria-hidden="true" />
                Design Atelier (Demo): Kala Ghoda, Mumbai · Indiranagar, Bengaluru
              </p>
              <p className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 text-sand" aria-hidden="true" />
                studio@casaluxe.example
              </p>
              <p className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5 text-sand" aria-hidden="true" />
                +91 22 4000 0000 (Demonstration)
              </p>
            </div>
          </div>

          {/* Categories */}
          <div>
            <h3 className="mb-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-sand">
              Shop Catalog
            </h3>
            <ul className="space-y-2.5 text-xs text-ivory/75">
              <li>
                <Link to="/furniture" className="hover:text-ivory">
                  Furniture
                </Link>
              </li>
              <li>
                <Link to="/home-decor" className="hover:text-ivory">
                  Home Décor
                </Link>
              </li>
              <li>
                <Link to="/lighting" className="hover:text-ivory">
                  Lighting
                </Link>
              </li>
              <li>
                <Link to="/textiles" className="hover:text-ivory">
                  Rugs &amp; Textiles
                </Link>
              </li>
              <li>
                <Link to="/collections" className="hover:text-ivory">
                  Collections
                </Link>
              </li>
              <li>
                <Link to="/rooms" className="hover:text-ivory">
                  Shop by Room
                </Link>
              </li>
              <li>
                <Link to="/bundles" className="hover:text-ivory">
                  Room Bundles
                </Link>
              </li>
            </ul>
          </div>

          {/* Studio & Tools */}
          <div>
            <h3 className="mb-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-sand">
              Design Studio
            </h3>
            <ul className="space-y-2.5 text-xs text-ivory/75">
              <li>
                <Link to="/shop-the-look" className="hover:text-ivory">
                  Shop the Look
                </Link>
              </li>
              <li>
                <Link to="/customize" className="hover:text-ivory">
                  Furniture Customizer
                </Link>
              </li>
              <li>
                <Link to="/style-finder" className="hover:text-ivory">
                  Interior Style Finder
                </Link>
              </li>
              <li>
                <Link to="/compare" className="hover:text-ivory">
                  Compare Products
                </Link>
              </li>
              <li>
                <Link to="/consultation" className="hover:text-ivory">
                  Interior Consultation
                </Link>
              </li>
              <li>
                <Link to="/journal" className="hover:text-ivory">
                  Interior Inspiration
                </Link>
              </li>
              <li>
                <Link to="/admin" className="hover:text-ivory">
                  Admin Demo Dashboard
                </Link>
              </li>
            </ul>
          </div>

          {/* Support & Policies */}
          <div>
            <h3 className="mb-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-sand">
              Client Care
            </h3>
            <ul className="space-y-2.5 text-xs text-ivory/75">
              <li>
                <Link to="/about" className="hover:text-ivory">
                  About CASA LUXE
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-ivory">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/order-tracking" className="hover:text-ivory">
                  Order Tracking (Demo)
                </Link>
              </li>
              <li>
                <Link to="/faqs" className="hover:text-ivory">
                  FAQs
                </Link>
              </li>
              <li>
                <Link to="/shipping-policy" className="hover:text-ivory">
                  Shipping Policy
                </Link>
              </li>
              <li>
                <Link to="/return-policy" className="hover:text-ivory">
                  Return &amp; Refund Policy
                </Link>
              </li>
              <li>
                <Link to="/privacy-policy" className="hover:text-ivory">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="hover:text-ivory">
                  Terms &amp; Conditions
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Credit Bar */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-ivory/15 pt-8 text-xs text-ivory/65 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} CASA LUXE — Home &amp; Living. Portfolio Demonstration.</p>

          <div className="flex flex-wrap items-center gap-4">
            <span>
              Designed &amp; Developed by{' '}
              <a
                href="https://www.linkedin.com/in/mansi-mendapara-38b207335/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-sand underline underline-offset-4 transition-colors hover:text-ivory"
              >
                Mansi Mendapara
              </a>
            </span>

            <div className="flex items-center gap-3">
              <a
                href="https://github.com/MansiMendapara"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Mansi Mendapara on GitHub"
                className="text-ivory/75 transition-colors hover:text-sand"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href="https://www.linkedin.com/in/mansi-mendapara-38b207335/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Mansi Mendapara on LinkedIn"
                className="text-ivory/75 transition-colors hover:text-sand"
              >
                <Linkedin className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
