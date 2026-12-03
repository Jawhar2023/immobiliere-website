import { useState, useMemo, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import { SlidersHorizontal } from "lucide-react";
import { useTranslation } from "react-i18next";
import Layout from "@/components/layout/Layout";
import ProductCard from "@/components/products/ProductCard";
import { products, categories } from "@/data/products";

const Boutique = () => {
  const { t } = useTranslation();
  const [searchParams] = useSearchParams();
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedCollection, setSelectedCollection] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<string>("featured");

  useEffect(() => {
    const category = searchParams.get("category");
    const collection = searchParams.get("collection");
    if (category && categories.some((c) => c.id === category)) {
      setSelectedCategory(category);
    }
    if (collection) {
      setSelectedCollection(collection);
    }
  }, [searchParams]);

  const filteredProducts = useMemo(() => {
    let filtered = [...products];

    if (selectedCategory !== "all") {
      filtered = filtered.filter((p) => p.category === selectedCategory);
    }

    if (selectedCollection) {
      filtered = filtered.filter(
        (p) => p.collection.toLowerCase() === selectedCollection.toLowerCase()
      );
    }

    switch (sortBy) {
      case "price-low":
        filtered.sort((a, b) => a.price - b.price);
        break;
      case "price-high":
        filtered.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case "newest":
        filtered = filtered.filter((p) => p.isNew).concat(filtered.filter((p) => !p.isNew));
        break;
      default:
        break;
    }

    return filtered;
  }, [selectedCategory, selectedCollection, sortBy]);

  return (
    <Layout>
      <div className="boutique-page">
        {/* Compact header band */}
        <section className="boutique-page__hero">
          <div className="boutique-page__hero-inner">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-2 text-[11px] font-semibold uppercase tracking-[0.3em] text-accent"
            >
              Manzili
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 }}
              className="font-display text-4xl font-bold text-foreground md:text-5xl"
            >
              {t("shop.title")}
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="mt-3 max-w-lg text-muted-foreground"
            >
              {t("shop.subtitle")}
            </motion.p>
          </div>
        </section>

        {/* Full-bleed gallery wall */}
        <section className="boutique-page__gallery">
          <div className="boutique-page__toolbar">
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory("all");
                  setSelectedCollection(null);
                }}
                className={`boutique-chip ${
                  selectedCategory === "all" && !selectedCollection ? "is-active" : ""
                }`}
              >
                {t("shop.allProducts")}
              </button>
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(cat.id);
                    setSelectedCollection(null);
                  }}
                  className={`boutique-chip ${
                    selectedCategory === cat.id && !selectedCollection ? "is-active" : ""
                  }`}
                >
                  {t(`categories.${cat.id}`)}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-3 text-sm text-muted-foreground">
              <span className="font-medium text-foreground">
                {t("shop.productCount", { count: filteredProducts.length })}
              </span>
              <span className="hidden h-4 w-px bg-border sm:block" />
              <div className="flex items-center gap-2">
                <SlidersHorizontal className="h-4 w-4" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="cursor-pointer border-none bg-transparent focus:outline-none"
                >
                  <option value="featured">{t("shop.sortFeatured")}</option>
                  <option value="newest">{t("shop.sortNewest")}</option>
                  <option value="price-low">{t("shop.sortPriceLow")}</option>
                  <option value="price-high">{t("shop.sortPriceHigh")}</option>
                  <option value="rating">{t("shop.sortRating")}</option>
                </select>
              </div>
            </div>
          </div>

          <div className="boutique-page__grid">
            {filteredProducts.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className="py-20 text-center">
              <p className="text-lg text-muted-foreground">{t("shop.empty")}</p>
            </div>
          )}
        </section>
      </div>
    </Layout>
  );
};

export default Boutique;
