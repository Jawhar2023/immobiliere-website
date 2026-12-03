import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useTranslation } from "react-i18next";
import ProductCard from "@/components/products/ProductCard";
import { products } from "@/data/products";

const bestsellers = [...products].sort((a, b) => b.rating - a.rating).slice(0, 4);

const HomeBestSellers = () => {
  const { t } = useTranslation();

  return (
    <section className="section-padding">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end"
        >
          <div>
            <p className="mb-2 text-base font-medium uppercase tracking-[0.2em] text-accent md:text-lg">
              {t("home.bestsellers.eyebrow")}
            </p>
            <h2 className="font-display text-4xl font-bold text-foreground md:text-5xl lg:text-6xl">
              {t("home.bestsellers.title")}
            </h2>
          </div>
          <Link
            to="/boutique"
            className="inline-flex items-center gap-2 text-base font-semibold text-primary transition hover:text-accent md:text-lg"
          >
            {t("home.viewAllProducts")}
            <ArrowRight className="h-4 w-4 rtl:rotate-180" />
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4 md:gap-8">
          {bestsellers.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} variant="classic" />
          ))}
        </div>
      </div>
    </section>
  );
};

export default HomeBestSellers;
