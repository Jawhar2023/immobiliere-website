import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";
import { useTranslation } from "react-i18next";

const HomeTestimonials = () => {
  const { t } = useTranslation();
  const items = t("home.testimonials.items", { returnObjects: true }) as Array<{
    quote: string;
    name: string;
    role: string;
  }>;
  const list = Array.isArray(items) ? items : [];

  return (
    <section className="section-padding">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 text-center"
        >
          <p className="mb-2 text-sm font-medium uppercase tracking-[0.2em] text-accent">
            {t("home.testimonials.eyebrow")}
          </p>
          <h2 className="font-display text-3xl font-bold text-foreground md:text-5xl">
            {t("home.testimonials.title")}
          </h2>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-3">
          {list.map((item, index) => (
            <motion.blockquote
              key={item.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative rounded-3xl border border-border bg-background p-7 shadow-[var(--shadow-sm)]"
            >
              <Quote className="mb-4 h-8 w-8 text-accent/40" />
              <div className="mb-4 flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-gold text-gold" />
                ))}
              </div>
              <p className="text-sm leading-relaxed text-foreground/90">“{item.quote}”</p>
              <footer className="mt-6 border-t border-border pt-4">
                <cite className="not-italic font-semibold text-foreground">{item.name}</cite>
                <p className="text-xs text-muted-foreground">{item.role}</p>
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HomeTestimonials;
