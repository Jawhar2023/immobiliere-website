import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useTranslation } from "react-i18next";
import heroLiving from "@/assets/hero-living-room.jpg";

const HomeBrandStory = () => {
  const { t } = useTranslation();

  return (
    <section className="section-padding bg-secondary/40">
      <div className="container-custom grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="overflow-hidden rounded-3xl">
            <img
              src={heroLiving}
              alt={t("home.brandStory.title")}
              className="aspect-[4/5] w-full object-cover md:aspect-[5/4]"
            />
          </div>
          <div className="absolute -bottom-5 -right-2 rounded-2xl bg-accent px-5 py-4 text-accent-foreground shadow-xl md:-right-6">
            <p className="font-display text-3xl font-bold">10+</p>
            <p className="text-xs uppercase tracking-wider opacity-90">
              {t("home.brandStory.years")}
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
        >
          <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-accent">
            CASASHOP
          </p>
          <h2 className="font-display text-3xl font-bold text-foreground md:text-5xl">
            {t("home.brandStory.title")}
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
            {t("home.brandStory.body")}
          </p>
          <ul className="mt-6 space-y-3">
            {(["a", "b", "c"] as const).map((k) => (
              <li key={k} className="flex items-start gap-3 text-sm text-foreground">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                {t(`home.brandStory.point${k}`)}
              </li>
            ))}
          </ul>
          <Link to="/a-propos" className="mt-8 inline-flex">
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 font-medium text-primary-foreground"
            >
              {t("home.brandStory.cta")}
              <ArrowRight className="h-4 w-4 rtl:rotate-180" />
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default HomeBrandStory;
