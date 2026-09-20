import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useTranslation } from "react-i18next";
import Layout from "@/components/layout/Layout";
import { collections, products } from "@/data/products";
import ProductCard from "@/components/products/ProductCard";
import livingRoom from "@/assets/categories/living-room.jpg";
import diningRoom from "@/assets/categories/dining-room.jpg";
import bedroom from "@/assets/categories/bedroom.jpg";
import decor from "@/assets/categories/decor.jpg";

const collectionImages: Record<string, string> = {
  milano: livingRoom,
  torino: diningRoom,
  eleganza: bedroom,
  nordic: decor,
  royal: livingRoom,
  artisan: decor,
};

const Collections = () => {
  const { t } = useTranslation();
  const [activeCollection, setActiveCollection] = useState<string | null>(null);

  return (
    <Layout>
      {/* Page Header */}
      <section className="bg-secondary py-16 md:py-24">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-4">
              {t("collectionsPage.title")}
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {t("collectionsPage.subtitle")}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Collections Grid */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {collections.map((collection, index) => {
              const collectionProducts = products.filter(
                (p) => p.collection.toLowerCase() === collection.id
              );
              
              return (
                <motion.div
                  key={collection.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  onMouseEnter={() => setActiveCollection(collection.id)}
                  onMouseLeave={() => setActiveCollection(null)}
                  className="group"
                >
                  <Link to={`/boutique?collection=${collection.id}`} className="block">
                    <div className="relative aspect-[4/3] overflow-hidden rounded-2xl mb-6">
                      <motion.img
                        src={collectionImages[collection.id] || livingRoom}
                        alt={collection.name}
                        className="w-full h-full object-cover"
                        animate={{
                          scale: activeCollection === collection.id ? 1.05 : 1,
                        }}
                        transition={{ duration: 0.6 }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/20 to-transparent" />
                      
                      <div className="absolute bottom-0 left-0 right-0 p-6 text-primary-foreground">
                        <h3 className="text-2xl font-display font-bold mb-1">
                          {collection.name}
                        </h3>
                        <p className="text-primary-foreground/80 text-sm">
                          {t("collectionsPage.productCount", {
                            count: collectionProducts.length,
                          })}
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <p className="text-muted-foreground">
                        {t(`collections.${collection.id}`)}
                      </p>
                      <motion.div
                        animate={{
                          x: activeCollection === collection.id ? 5 : 0,
                        }}
                      >
                        <ArrowRight className="w-5 h-5 text-primary rtl:rotate-180" />
                      </motion.div>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Collection */}
      <section className="section-padding bg-secondary/50">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <p className="text-accent font-medium mb-2">
              {t("collectionsPage.featuredEyebrow")}
            </p>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
              {t("collectionsPage.featuredTitle")}
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              {t("collectionsPage.featuredDescription")}
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.slice(0, 4).map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link to="/boutique">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-primary text-primary-foreground font-medium rounded-full inline-flex items-center gap-2"
              >
                {t("collectionsPage.viewAllProducts")}
                <ArrowRight className="w-5 h-5 rtl:rotate-180" />
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Collections;
