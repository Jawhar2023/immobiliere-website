import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Instagram } from "lucide-react";
import { useTranslation } from "react-i18next";
import { products } from "@/data/products";

const shots = products.slice(0, 6);

const HomeInstagramShop = () => {
  const { t } = useTranslation();

  return (
    <section className="section-padding bg-secondary/30">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-10 text-center"
        >
          <p className="mb-2 text-sm font-medium uppercase tracking-[0.2em] text-accent">
            {t("home.instagram.eyebrow")}
          </p>
          <h2 className="font-display text-3xl font-bold text-foreground md:text-5xl">
            {t("home.instagram.title")}
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
            {t("home.instagram.subtitle")}
          </p>
        </motion.div>

        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
          {shots.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
            >
              <Link
                to={`/produit/${product.id}`}
                className="group relative block aspect-square overflow-hidden rounded-2xl"
              >
                <img
                  src={product.image}
                  alt={t(`products.${product.id}.name`)}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-primary/0 transition group-hover:bg-primary/45">
                  <Instagram className="h-8 w-8 text-primary-foreground opacity-0 transition group-hover:opacity-100" />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HomeInstagramShop;
