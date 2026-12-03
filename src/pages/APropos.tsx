import { motion } from "framer-motion";
import { Award, Users, Heart, Leaf, MapPin, Clock, Phone } from "lucide-react";
import { useTranslation } from "react-i18next";
import Layout from "@/components/layout/Layout";
import heroImage from "@/assets/hero-living-room.jpg";
import livingRoom from "@/assets/categories/living-room.jpg";

const valueKeys = [
  { icon: Award, key: "quality" },
  { icon: Users, key: "service" },
  { icon: Heart, key: "passion" },
  { icon: Leaf, key: "sustainability" },
] as const;

const APropos = () => {
  const { t } = useTranslation();

  const stats = [
    { number: "10+", label: t("about.stats.experience") },
    { number: "5000+", label: t("about.stats.clients") },
    { number: "500+", label: t("about.stats.products") },
    { number: "4.2", label: t("about.stats.rating") },
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-[400px] overflow-hidden">
        <img
          src={heroImage}
          alt={t("about.heroAlt")}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 hero-overlay" />
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center text-primary-foreground"
          >
            <h1 className="mb-4 font-display text-5xl font-bold md:text-7xl">
              {t("about.heroTitle")}
            </h1>
            <p className="mx-auto max-w-2xl px-4 text-xl text-primary-foreground/80 md:text-2xl">
              {t("about.heroSubtitle")}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <p className="text-accent font-medium mb-4">{t("about.eyebrow")}</p>
              <h2 className="mb-6 font-display text-3xl font-bold text-foreground md:text-5xl">
                {t("about.title")}
              </h2>
              <div className="space-y-4 text-base leading-relaxed text-muted-foreground md:text-lg">
                <p>{t("about.p1")}</p>
                <p>{t("about.p2")}</p>
                <p>{t("about.p3")}</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-[4/3] rounded-2xl overflow-hidden">
                <img
                  src={livingRoom}
                  alt={t("about.interiorAlt")}
                  className="w-full h-full object-cover"
                />
              </div>
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="absolute -bottom-8 -left-8 rtl:-left-auto rtl:-right-8 bg-primary text-primary-foreground p-8 rounded-2xl shadow-xl"
              >
                <p className="text-4xl font-display font-bold">10+</p>
                <p className="text-primary-foreground/80">{t("about.yearsExcellence")}</p>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-secondary">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <p className="text-4xl md:text-5xl font-display font-bold text-primary mb-2">
                  {stat.number}
                </p>
                <p className="text-muted-foreground">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <p className="text-accent font-medium mb-2">{t("about.valuesEyebrow")}</p>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground">
              {t("about.valuesTitle")}
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {valueKeys.map((value, index) => (
              <motion.div
                key={value.key}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center p-6"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-accent/10 text-accent rounded-full mb-6">
                  <value.icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-display font-semibold text-foreground mb-3">
                  {t(`about.values.${value.key}.title`)}
                </h3>
                <p className="text-muted-foreground">
                  {t(`about.values.${value.key}.description`)}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Visit Us */}
      <section className="section-padding bg-primary text-primary-foreground">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">
                {t("about.visitTitle")}
              </h2>
              <p className="text-primary-foreground/80 mb-8 leading-relaxed">
                {t("about.visitBody")}
              </p>
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <MapPin className="w-6 h-6" />
                  <span>{t("about.address")}</span>
                </div>
                <div className="flex items-center gap-4">
                  <Clock className="w-6 h-6" />
                  <span>{t("about.hours")}</span>
                </div>
                <div className="flex items-center gap-4">
                  <Phone className="w-6 h-6" />
                  <a href="tel:+21652271887" className="hover:underline">
                    +216 52 271 887
                  </a>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="aspect-video rounded-2xl overflow-hidden"
            >
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3194.8977456078436!2d10.1815!3d36.8065!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzbCsDQ4JzIzLjQiTiAxMMKwMTAnNTMuNCJF!5e0!3m2!1sfr!2stn!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title={t("about.mapTitle")}
              />
            </motion.div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default APropos;
