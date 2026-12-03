import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { products } from "@/data/products";

const hotspots = [
  { id: products.find((p) => p.category === "chaises")?.id ?? products[0]?.id, top: "58%", left: "28%" },
  { id: products.find((p) => p.category === "tables")?.id ?? products[1]?.id, top: "72%", left: "62%" },
  { id: products.find((p) => p.category === "lustres")?.id ?? products[2]?.id, top: "38%", left: "78%" },
] as const;

const HomeLookbook = () => {
  const { t } = useTranslation();

  return (
    <section className="section-padding">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-10 text-center"
        >
          <p className="mb-2 text-sm font-medium uppercase tracking-[0.2em] text-accent">
            {t("home.lookbook.eyebrow")}
          </p>
          <h2 className="font-display text-3xl font-bold text-foreground md:text-5xl">
            {t("home.lookbook.title")}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            {t("home.lookbook.subtitle")}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-3xl bg-white"
        >
          <img
            src="/products/chaises/type-15/01.webp"
            alt={t("home.lookbook.title")}
            className="aspect-[16/10] w-full object-contain p-10 md:aspect-[21/9] md:p-16"
          />
          <div className="absolute inset-0 bg-primary/5" />
          {hotspots.map((spot, i) => {
            if (!spot.id) return null;
            const product = products.find((p) => p.id === spot.id);
            return (
              <Link
                key={spot.id}
                to={`/produit/${spot.id}`}
                style={{ top: spot.top, left: spot.left }}
                className="group absolute -translate-x-1/2 -translate-y-1/2"
              >
                <span className="relative flex h-8 w-8 items-center justify-center">
                  <span className="absolute inset-0 animate-ping rounded-full bg-accent/50" />
                  <span className="relative flex h-8 w-8 items-center justify-center rounded-full bg-accent text-xs font-bold text-accent-foreground shadow-lg ring-4 ring-background/40">
                    {i + 1}
                  </span>
                </span>
                <span className="pointer-events-none absolute left-1/2 top-10 hidden -translate-x-1/2 whitespace-nowrap rounded-full bg-background px-3 py-1 text-xs font-medium text-foreground shadow-md group-hover:block">
                  {product?.name ?? t(`products.${spot.id}.name`)}
                </span>
              </Link>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default HomeLookbook;
