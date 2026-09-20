import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { collections } from "@/data/products";

const HomeBrandLogos = () => {
  const { t } = useTranslation();

  return (
    <section className="border-y border-border bg-background py-10">
      <div className="container-custom">
        <p className="mb-6 text-center text-xs font-medium uppercase tracking-[0.25em] text-muted-foreground">
          {t("home.brandLogos")}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4 md:gap-x-16">
          {collections.map((c, i) => (
            <motion.span
              key={c.id}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="font-display text-xl font-semibold tracking-wide text-foreground/35 transition hover:text-foreground md:text-2xl"
            >
              {c.name}
            </motion.span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HomeBrandLogos;
