import { motion } from "framer-motion";
import { Truck, Shield, Headphones, RefreshCw } from "lucide-react";
import { useTranslation } from "react-i18next";

const items = [
  { icon: Truck, key: "delivery" },
  { icon: Shield, key: "warranty" },
  { icon: Headphones, key: "support" },
  { icon: RefreshCw, key: "returns" },
] as const;

const HomeIconBoxes = () => {
  const { t } = useTranslation();

  return (
    <section className="border-b border-border bg-secondary/60 py-10 md:py-14">
      <div className="container-custom grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item, index) => (
          <motion.div
            key={item.key}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.08 }}
            className="group flex items-start gap-4 rounded-2xl bg-background/80 p-5 ring-1 ring-border transition hover:ring-accent/40"
          >
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground transition group-hover:bg-accent">
              <item.icon className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-display text-lg font-semibold text-foreground">
                {t(`home.features.${item.key}.title`)}
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                {t(`home.features.${item.key}.description`)}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default HomeIconBoxes;
