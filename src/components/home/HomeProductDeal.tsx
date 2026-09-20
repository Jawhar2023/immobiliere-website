import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Clock } from "lucide-react";
import { useTranslation } from "react-i18next";
import { products } from "@/data/products";
import { useProductTranslator } from "@/hooks/useTranslatedProduct";

function useCountdown(target: Date) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);
  const diff = Math.max(0, target.getTime() - now);
  const days = Math.floor(diff / 86400000);
  const hours = Math.floor((diff % 86400000) / 3600000);
  const minutes = Math.floor((diff % 3600000) / 60000);
  const seconds = Math.floor((diff % 60000) / 1000);
  return { days, hours, minutes, seconds };
}

const HomeProductDeal = () => {
  const { t } = useTranslation();
  const translateProduct = useProductTranslator();
  const dealProduct = products.find((p) => p.isSale) ?? products[1];
  const p = translateProduct(dealProduct);
  const end = useMemo(() => {
    const d = new Date();
    d.setDate(d.getDate() + 3);
    d.setHours(23, 59, 59, 0);
    return d;
  }, []);
  const { days, hours, minutes, seconds } = useCountdown(end);
  const units = [
    { label: t("home.deal.days"), value: days },
    { label: t("home.deal.hours"), value: hours },
    { label: t("home.deal.minutes"), value: minutes },
    { label: t("home.deal.seconds"), value: seconds },
  ];

  return (
    <section className="section-padding bg-primary text-primary-foreground">
      <div className="container-custom grid items-center gap-10 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-3xl"
        >
          <img src={dealProduct.image} alt={p.name} className="aspect-[4/3] w-full object-cover" />
          <span className="absolute left-4 top-4 rounded-full bg-accent px-3 py-1 text-xs font-semibold uppercase tracking-wider text-accent-foreground">
            {t("home.deal.badge")}
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <div className="mb-3 inline-flex items-center gap-2 text-sm uppercase tracking-[0.2em] text-accent">
            <Clock className="h-4 w-4" />
            {t("home.deal.eyebrow")}
          </div>
          <h2 className="font-display text-3xl font-bold md:text-5xl">{p.name}</h2>
          <p className="mt-4 max-w-md text-primary-foreground/75">{t("home.deal.subtitle")}</p>
          <div className="mt-5 flex items-baseline gap-3">
            <span className="font-display text-3xl font-bold text-accent">
              {dealProduct.price.toLocaleString()} {t("common.currency")}
            </span>
            {dealProduct.originalPrice && (
              <span className="text-lg text-primary-foreground/50 line-through">
                {dealProduct.originalPrice.toLocaleString()} {t("common.currency")}
              </span>
            )}
          </div>

          <div className="mt-8 grid grid-cols-4 gap-3">
            {units.map((u) => (
              <div key={u.label} className="rounded-xl bg-primary-foreground/10 px-2 py-3 text-center ring-1 ring-primary-foreground/15">
                <div className="font-display text-2xl font-bold tabular-nums md:text-3xl">
                  {String(u.value).padStart(2, "0")}
                </div>
                <div className="mt-1 text-[10px] uppercase tracking-wider text-primary-foreground/60">
                  {u.label}
                </div>
              </div>
            ))}
          </div>

          <Link to={`/produit/${dealProduct.id}`} className="mt-8 inline-block">
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="rounded-full bg-accent px-8 py-4 font-medium text-accent-foreground"
            >
              {t("home.deal.cta")}
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default HomeProductDeal;
