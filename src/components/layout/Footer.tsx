import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Facebook, Instagram, MapPin, Phone, Mail, Clock } from "lucide-react";
import { useTranslation } from "react-i18next";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const { t } = useTranslation();

  const quickLinks = [
    { key: "home", path: "/" },
    { key: "shop", path: "/boutique" },
    { key: "collections", path: "/collections" },
    { key: "about", path: "/a-propos" },
    { key: "contact", path: "/contact" },
  ] as const;

  const categoryIds = ["chaises", "tables", "horloges", "lustres"] as const;

  return (
    <footer className="bg-primary text-primary-foreground">
      {/* Main footer */}
      <div className="container-custom section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="space-y-6">
            <h2 className="font-display text-4xl font-bold">Manzili</h2>
            <p className="text-base leading-relaxed text-primary-foreground/80 md:text-lg">
              {t("footer.tagline")}
            </p>
            <div className="flex gap-4">
              <motion.a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1, y: -2 }}
                className="p-3 bg-primary-foreground/10 rounded-full hover:bg-primary-foreground/20 transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </motion.a>
              <motion.a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1, y: -2 }}
                className="p-3 bg-primary-foreground/10 rounded-full hover:bg-primary-foreground/20 transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </motion.a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h3 className="font-display text-2xl font-semibold">{t("footer.quickLinks")}</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-base text-primary-foreground/80 transition-colors link-underline hover:text-primary-foreground md:text-lg"
                  >
                    {t(`nav.${link.key}`)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div className="space-y-6">
            <h3 className="font-display text-2xl font-semibold">{t("footer.categories")}</h3>
            <ul className="space-y-3">
              {categoryIds.map((id) => (
                <li key={id}>
                  <Link
                    to={`/boutique?category=${id}`}
                    className="text-base text-primary-foreground/80 transition-colors link-underline hover:text-primary-foreground md:text-lg"
                  >
                    {t(`categories.${id}`)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-6">
            <h3 className="font-display text-2xl font-semibold">{t("footer.contact")}</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 mt-0.5 flex-shrink-0" />
                <span className="text-primary-foreground/80">{t("footer.address")}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 flex-shrink-0" />
                <a href="tel:+21652271887" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  +216 52 271 887
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 flex-shrink-0" />
                <a href="mailto:contact@manzili.tn" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  contact@manzili.tn
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="w-5 h-5 flex-shrink-0" />
                <span className="text-primary-foreground/80">{t("footer.hours")}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-primary-foreground/10">
        <div className="container-custom py-6 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-primary-foreground/60">
          <p>{t("footer.copyright", { year: currentYear })}</p>
          <div className="flex gap-6">
            <Link to="/" className="hover:text-primary-foreground transition-colors">
              {t("footer.privacy")}
            </Link>
            <Link to="/" className="hover:text-primary-foreground transition-colors">
              {t("footer.terms")}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
