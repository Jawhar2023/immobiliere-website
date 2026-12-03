import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Search, User, Heart, ShoppingBag, Menu, X, Phone, MapPin, Star } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useCart } from "@/contexts/CartContext";
import LanguageSwitcher from "@/components/layout/LanguageSwitcher";

const navPaths = [
  { path: "/", key: "home" },
  { path: "/boutique", key: "shop" },
  { path: "/collections", key: "collections" },
  { path: "/a-propos", key: "about" },
  { path: "/contact", key: "contact" },
] as const;

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const { totalItems } = useCart();
  const { t } = useTranslation();

  const isHome = location.pathname === "/";
  const isTransparent = isHome && !scrolled && !isMenuOpen;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

  const iconBtnClass = isTransparent
    ? "p-2 rounded-full text-white hover:bg-white/15 transition-colors"
    : "p-2 rounded-full hover:bg-secondary transition-colors";

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          isTransparent
            ? "bg-transparent"
            : "bg-background/95 backdrop-blur-md border-b border-border shadow-sm"
        }`}
      >
        {/* Top bar — only on solid header */}
        {!isTransparent && (
          <div className="bg-primary text-primary-foreground py-2.5 text-sm md:text-base">
            <div className="container-custom flex items-center justify-between">
              <div className="flex items-center gap-6">
                <a href="tel:+21652271887" className="flex items-center gap-2 hover:text-accent transition-colors">
                  <Phone className="w-4 h-4" />
                  <span>+216 52 271 887</span>
                </a>
                <span className="hidden md:flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  {t("header.location")}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Star className="w-4 h-4 fill-gold text-gold" />
                <span>{t("header.reviews")}</span>
              </div>
            </div>
          </div>
        )}

        <div className="container-custom">
          <div className="flex items-center justify-between h-20">
            <Link to="/" className="flex-shrink-0">
              <motion.h1
                className={`text-3xl md:text-4xl font-display font-bold transition-colors ${
                  isTransparent ? "text-white drop-shadow-sm" : "text-primary"
                }`}
                whileHover={{ scale: 1.02 }}
              >
                Manzili
              </motion.h1>
            </Link>

            <nav className="hidden lg:flex items-center gap-8">
              {navPaths.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`link-underline text-base font-medium transition-colors ${
                    isTransparent
                      ? location.pathname === link.path
                        ? "text-white"
                        : "text-white/85 hover:text-white"
                      : location.pathname === link.path
                        ? "text-primary"
                        : "text-muted-foreground hover:text-primary"
                  }`}
                >
                  {t(`nav.${link.key}`)}
                </Link>
              ))}
            </nav>

            <div
              className={`flex items-center gap-3 sm:gap-4 ${
                isTransparent ? "text-white" : "text-foreground"
              }`}
            >
              <LanguageSwitcher variant={isTransparent ? "overlay" : "default"} />

              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsSearchOpen(true)}
                className={iconBtnClass}
              >
                <Search className="w-5 h-5" />
              </motion.button>

              <Link to="/a-propos">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className={`${iconBtnClass} hidden md:block`}
                >
                  <User className="w-5 h-5" />
                </motion.button>
              </Link>

              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className={`${iconBtnClass} hidden md:block`}
              >
                <Heart className="w-5 h-5" />
              </motion.button>

              <Link to="/panier">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className={`${iconBtnClass} relative`}
                >
                  <ShoppingBag className="w-5 h-5" />
                  {totalItems > 0 && (
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="absolute -top-1 -right-1 w-5 h-5 bg-accent text-accent-foreground text-xs rounded-full flex items-center justify-center font-medium"
                    >
                      {totalItems}
                    </motion.span>
                  )}
                </motion.button>
              </Link>

              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className={`${iconBtnClass} lg:hidden`}
              >
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </motion.button>
            </div>
          </div>
        </div>

        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="lg:hidden border-t border-border bg-background"
            >
              <nav className="container-custom py-6 space-y-4">
                {navPaths.map((link, index) => (
                  <motion.div
                    key={link.path}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Link
                      to={link.path}
                      onClick={() => setIsMenuOpen(false)}
                      className={`block py-2 text-lg font-medium ${
                        location.pathname === link.path
                          ? "text-primary"
                          : "text-muted-foreground"
                      }`}
                    >
                      {t(`nav.${link.key}`)}
                    </Link>
                  </motion.div>
                ))}
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      {/* Clear fixed header on inner pages */}
      {!isHome && <div className="h-[7.5rem]" aria-hidden />}

      <AnimatePresence>
        {isSearchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-background/95 backdrop-blur-md"
          >
            <div className="container-custom pt-32">
              <motion.div
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.1 }}
                className="relative"
              >
                <input
                  type="text"
                  placeholder={t("header.searchPlaceholder")}
                  autoFocus
                  className="w-full text-2xl md:text-4xl font-display bg-transparent border-b-2 border-primary pb-4 focus:outline-none"
                />
                <button
                  onClick={() => setIsSearchOpen(false)}
                  className="absolute top-0 right-0 p-2 rtl:right-auto rtl:left-0"
                >
                  <X className="w-8 h-8" />
                </button>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;
