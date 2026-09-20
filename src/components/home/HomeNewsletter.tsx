import { useState } from "react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { useTranslation } from "react-i18next";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const HomeNewsletter = () => {
  const { t } = useTranslation();
  const [email, setEmail] = useState("");

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    toast.success(t("home.newsletter.success"));
    setEmail("");
  };

  return (
    <section className="relative overflow-hidden py-16 md:py-24">
      <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary to-charcoal" />
      <div className="container-custom relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto max-w-2xl text-center text-primary-foreground"
        >
          <p className="mb-3 text-sm font-medium uppercase tracking-[0.22em] text-accent">
            {t("home.newsletter.eyebrow")}
          </p>
          <h2 className="font-display text-3xl font-bold md:text-5xl">
            {t("home.newsletter.title")}
          </h2>
          <p className="mt-4 text-primary-foreground/75">{t("home.newsletter.subtitle")}</p>
          <form
            onSubmit={onSubmit}
            className="mx-auto mt-8 flex max-w-lg flex-col gap-3 sm:flex-row"
          >
            <Input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={t("home.newsletter.placeholder")}
              className="h-12 border-primary-foreground/20 bg-primary-foreground/10 text-primary-foreground placeholder:text-primary-foreground/50"
            />
            <Button
              type="submit"
              className="h-12 shrink-0 bg-accent px-8 font-semibold text-accent-foreground hover:bg-accent/90"
            >
              {t("home.newsletter.cta")}
            </Button>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

export default HomeNewsletter;
