import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Star } from "lucide-react";
import { Trans, useTranslation } from "react-i18next";
import Layout from "@/components/layout/Layout";
import HeroVideos from "@/components/home/HeroVideos";
import HomeMarquee from "@/components/home/HomeMarquee";
import HomeIconBoxes from "@/components/home/HomeIconBoxes";
import HomeCollectionPackery from "@/components/home/HomeCollectionPackery";
import HomeProductDeal from "@/components/home/HomeProductDeal";
import HomeLookbook from "@/components/home/HomeLookbook";
import HomeBestSellers from "@/components/home/HomeBestSellers";
import HomeBrandStory from "@/components/home/HomeBrandStory";
import HomeBrandLogos from "@/components/home/HomeBrandLogos";
import HomeInstagramShop from "@/components/home/HomeInstagramShop";
import HomeNewsletter from "@/components/home/HomeNewsletter";
import HomeTestimonials from "@/components/home/HomeTestimonials";
import ProductCard from "@/components/products/ProductCard";
import { products } from "@/data/products";

const featuredProducts = products.slice(0, 8);

const Index = () => {
  const { t } = useTranslation();

  return (
    <Layout>
      {/* Hero Section — full viewport behind transparent navbar */}
      <section className="relative h-[100dvh] min-h-[600px] overflow-hidden">
        <HeroVideos />

        <div className="relative z-10 h-full container-custom flex items-center pt-20">
          <div className="max-w-2xl">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="mb-4 text-xl text-primary-foreground/90 md:text-2xl"
            >
              {t("home.welcome")}
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="mb-6 font-display text-5xl font-bold leading-tight text-primary-foreground md:text-7xl lg:text-8xl"
            >
              {t("home.title1")}
              <br />
              {t("home.title2")}
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="mb-8 max-w-xl text-lg text-primary-foreground/80 md:text-xl md:leading-8"
            >
              {t("home.subtitle")}
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 }}
              className="flex flex-wrap gap-4"
            >
              <Link to="/boutique">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center gap-2 rounded-full bg-primary-foreground px-9 py-4 text-lg font-semibold text-primary transition-colors hover:bg-primary-foreground/90"
                >
                  {t("home.ctaCollection")}
                  <ArrowRight className="h-5 w-5 rtl:rotate-180" />
                </motion.button>
              </Link>
              <Link to="/a-propos">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="btn-outline-light rounded-full px-9 py-4 text-lg font-semibold"
                >
                  {t("home.ctaStory")}
                </motion.button>
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="w-6 h-10 border-2 border-primary-foreground/50 rounded-full flex items-start justify-center p-2"
          >
            <div className="w-1 h-2 bg-primary-foreground/50 rounded-full" />
          </motion.div>
        </motion.div>
      </section>

      {/* Milano-style sections */}
      <HomeMarquee />
      <HomeIconBoxes />
      <HomeCollectionPackery />

      {/* Featured Products */}
      <section className="section-padding bg-secondary/50">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col md:flex-row md:items-end justify-between mb-12"
          >
            <div>
              <p className="mb-2 text-base font-medium uppercase tracking-[0.18em] text-accent md:text-lg">
                {t("home.featuredProducts")}
              </p>
              <h2 className="font-display text-4xl font-bold text-foreground md:text-5xl lg:text-6xl">
                {t("home.newArrivals")}
              </h2>
            </div>
            <Link
              to="/boutique"
              className="text-primary font-medium flex items-center gap-2 mt-4 md:mt-0 group"
            >
              {t("home.viewAllProducts")}
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform rtl:rotate-180" />
            </Link>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7 md:gap-8">
            {featuredProducts.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} variant="classic" />
            ))}
          </div>
        </div>
      </section>

      <HomeProductDeal />
      <HomeLookbook />
      <HomeBestSellers />
      <HomeBrandStory />
      <HomeBrandLogos />
      <HomeTestimonials />
      <HomeInstagramShop />
      <HomeNewsletter />

      {/* CTA Banner */}
      <section className="section-padding bg-primary text-primary-foreground">
        <div className="container-custom text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto"
          >
            <h2 className="mb-6 font-display text-4xl font-bold md:text-5xl lg:text-6xl">
              {t("home.ctaTitle")}
            </h2>
            <p className="mb-8 text-xl text-primary-foreground/80 md:text-2xl">
              {t("home.ctaSubtitle")}
            </p>
            <Link to="/contact">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="rounded-full bg-primary-foreground px-9 py-4 text-lg font-semibold text-primary"
              >
                {t("home.ctaButton")}
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="section-padding bg-accent/5">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-background rounded-full shadow-sm mb-6">
              <img src="https://www.google.com/favicon.ico" alt="Google" className="w-5 h-5" />
              <span className="font-medium">{t("home.googleReviews")}</span>
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-gold text-gold" />
                ))}
              </div>
            </div>

            <h2 className="text-3xl md:text-5xl font-display font-bold text-foreground mb-4">
              {t("home.reviewsTitle")}
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              <Trans
                i18nKey="home.reviewsBody"
                components={{
                  brand: <span className="text-accent font-medium" />,
                }}
              />
            </p>
            <p className="text-muted-foreground mb-8">
              {t("home.reviewsNote")}
            </p>

            <div className="flex flex-wrap justify-center gap-4 mb-8">
              <span className="inline-flex items-center gap-2 px-4 py-2 text-accent border border-accent rounded-full">
                {t("home.reviewBullet1")}
              </span>
              <span className="inline-flex items-center gap-2 px-4 py-2 text-accent border border-accent rounded-full">
                {t("home.reviewBullet2")}
              </span>
              <span className="inline-flex items-center gap-2 px-4 py-2 text-accent border border-accent rounded-full">
                {t("home.reviewBullet3")}
              </span>
            </div>

            <motion.a
              href="https://maps.app.goo.gl/bbhHSuzGCpb29kur7"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-2 px-8 py-4 bg-accent text-accent-foreground font-medium rounded-full"
            >
              <Star className="w-5 h-5" />
              {t("home.writeReview")}
              <ArrowRight className="w-5 h-5 rtl:rotate-180" />
            </motion.a>
            <p className="text-sm text-accent mt-4">
              {t("home.redirectNote")}
            </p>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
