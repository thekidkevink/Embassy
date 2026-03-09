import { Link } from "react-router-dom";
import { Instagram, Facebook, Twitter, Mail, ArrowRight } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-neutral-950 border-t border-gray-800/30 py-16 px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <h3 className="text-3xl font-bold text-gray-100 mb-6 tracking-wide">
              EMBASSY
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed mb-8">
              The premier destination for exceptional spirits, curated with
              passion and served with excellence since 1998.
            </p>
            <div className="flex items-center gap-4">
              <a
                href="https://www.instagram.com/embassyliquorstorewindhoek/"
                className="text-gray-400 hover:text-gray-200 transition-colors duration-300"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="https://www.facebook.com/EmbassyLiquorStore/"
                className="text-gray-400 hover:text-gray-200 transition-colors duration-300"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="https://x.com/embassy_liquor"
                className="text-gray-400 hover:text-gray-200 transition-colors duration-300"
                aria-label="Twitter"
              >
                <Twitter className="h-5 w-5" />
              </a>
              <a
                href="mailto:info@embassyliquorstore.com"
                className="text-gray-400 hover:text-gray-200 transition-colors duration-300"
                aria-label="Email"
              >
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-gray-100 font-bold text-lg mb-8 tracking-wide">
              COLLECTIONS
            </h4>
            <ul className="space-y-4">
              <li>
                <Link
                  to="/products"
                  className="text-gray-400 hover:text-gray-200 transition-colors duration-300 text-sm"
                >
                  Whiskey
                </Link>
              </li>
              <li>
                <Link
                  to="/products"
                  className="text-gray-400 hover:text-gray-200 transition-colors duration-300 text-sm"
                >
                  Wine
                </Link>
              </li>
              <li>
                <Link
                  to="/products"
                  className="text-gray-400 hover:text-gray-200 transition-colors duration-300 text-sm"
                >
                  Spirits
                </Link>
              </li>
              <li>
                <Link
                  to="/products"
                  className="text-gray-400 hover:text-gray-200 transition-colors duration-300 text-sm"
                >
                  Limited Editions
                </Link>
              </li>
              <li>
                <Link
                  to="/products"
                  className="text-gray-400 hover:text-gray-200 transition-colors duration-300 text-sm"
                >
                  New Arrivals
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-gray-100 font-bold text-lg mb-8 tracking-wide">
              COMPANY
            </h4>
            <ul className="space-y-4">
              <li>
                <Link
                  to="/about"
                  className="text-gray-400 hover:text-gray-200 transition-colors duration-300 text-sm"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  to="/stories"
                  className="text-gray-400 hover:text-gray-200 transition-colors duration-300 text-sm"
                >
                  Our Stories
                </Link>
              </li>
              <li>
                <Link
                  to="#"
                  className="text-gray-400 hover:text-gray-200 transition-colors duration-300 text-sm"
                >
                  Concierge Service
                </Link>
              </li>
              <li>
                <Link
                  to="#"
                  className="text-gray-400 hover:text-gray-200 transition-colors duration-300 text-sm"
                >
                  Private Tastings
                </Link>
              </li>
              <li>
                <Link
                  to="#"
                  className="text-gray-400 hover:text-gray-200 transition-colors duration-300 text-sm"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-gray-100 font-bold text-lg mb-8 tracking-wide">
              CONTACT
            </h4>
            <ul className="space-y-4">
              <li className="text-gray-400 text-sm">+264 61 123 4567</li>
              <li className="text-gray-400 text-sm">info@embassyliquor.com</li>
              <li className="text-gray-400 text-sm">Windhoek, Namibia</li>
              <li className="mt-8">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 text-gray-300 hover:text-gray-100 transition-colors duration-300 text-sm font-bold"
                >
                  Schedule Consultation
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-12 border-t border-gray-800/30">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="text-center md:text-left">
              <p className="text-xs text-gray-500 tracking-widest mb-2">
                © {currentYear} EMBASSY LIQUOR STORE. ALL RIGHTS RESERVED.
              </p>
              <p className="text-xs text-gray-600">LUXURY REDEFINED</p>
            </div>

            <div className="flex items-center gap-8 text-xs text-gray-500">
              <Link
                to="#"
                className="hover:text-gray-200 transition-colors duration-300"
              >
                Privacy Policy
              </Link>
              <Link
                to="#"
                className="hover:text-gray-200 transition-colors duration-300"
              >
                Terms of Service
              </Link>
              <Link
                to="#"
                className="hover:text-gray-200 transition-colors duration-300"
              >
                Age Verification
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
