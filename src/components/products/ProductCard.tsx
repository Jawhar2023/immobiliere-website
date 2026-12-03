import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Heart, ShoppingBag, Star } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Product } from "@/data/products";
import { useCart } from "@/contexts/CartContext";
import { useTranslatedProduct } from "@/hooks/useTranslatedProduct";

interface ProductCardProps {
  product: Product;
  index?: number;
  /** gallery = boutique style (default). classic = larger home/collections style */
  variant?: "gallery" | "classic";
}

const ProductCard = ({ product, index = 0, variant = "gallery" }: ProductCardProps) => {
  const { addToCart } = useCart();
  const { t } = useTranslation();
  const translated = useTranslatedProduct(product);
  const displayName = translated?.name ?? product.name;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
  };

  if (variant === "classic") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.45, delay: Math.min(index * 0.05, 0.25) }}
      >
        <Link to={`/produit/${product.id}`} className="group block">
          <div className="overflow-hidden rounded-2xl bg-white shadow-sm transition-shadow duration-500 hover:shadow-[0_16px_40px_rgba(0,0,0,0.1)]">
            <div className="relative aspect-square overflow-hidden bg-secondary">
              <img
                src={product.image}
                alt={displayName}
                loading="lazy"
                className="h-full w-full scale-[1.12] object-contain transition-transform duration-700 ease-out group-hover:scale-[1.18]"
              />

              <div className="absolute left-4 top-4 z-10 flex flex-col gap-2 rtl:left-auto rtl:right-4">
                {product.isNew && (
                  <span className="rounded-full bg-primary px-3.5 py-1.5 text-sm font-medium text-primary-foreground">
                    {t("product.badgeNew")}
                  </span>
                )}
                {product.isSale && (
                  <span className="rounded-full bg-accent px-3.5 py-1.5 text-sm font-medium text-accent-foreground">
                    {t("product.badgeSale")}
                  </span>
                )}
              </div>

              <button
                type="button"
                onClick={handleWishlist}
                className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/95 text-foreground opacity-0 shadow-sm transition-opacity duration-300 group-hover:opacity-100 rtl:left-4 rtl:right-auto"
                aria-label="Wishlist"
              >
                <Heart className="h-5 w-5" />
              </button>

              <div className="absolute inset-x-4 bottom-4 z-10 translate-y-2 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                <button
                  type="button"
                  onClick={handleAddToCart}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-3.5 text-base font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
                >
                  <ShoppingBag className="h-5 w-5" />
                  {t("product.addToCart")}
                </button>
              </div>
            </div>

            <div className="space-y-2.5 px-5 py-5">
              <p className="text-sm uppercase tracking-[0.14em] text-muted-foreground">
                {product.brand}
              </p>
              <h3 className="font-display text-xl font-semibold leading-snug text-foreground transition-colors group-hover:text-primary line-clamp-1 md:text-2xl">
                {displayName}
              </h3>

              <div className="flex items-center gap-1.5">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`h-4 w-4 md:h-5 md:w-4 ${
                      i < Math.floor(product.rating) ? "fill-gold text-gold" : "text-muted"
                    }`}
                  />
                ))}
                <span className="ml-1 text-sm text-muted-foreground rtl:ml-0 rtl:mr-1 md:text-base">
                  ({product.reviews})
                </span>
              </div>

              <div className="flex items-center gap-2.5 pt-1">
                <span className="text-xl font-bold text-foreground md:text-2xl">
                  {product.price.toLocaleString()} {t("common.currency")}
                </span>
                {product.originalPrice && (
                  <span className="text-base text-muted-foreground line-through md:text-lg">
                    {product.originalPrice.toLocaleString()} {t("common.currency")}
                  </span>
                )}
              </div>
            </div>
          </div>
        </Link>
      </motion.div>
    );
  }

  // Boutique gallery variant — unchanged look
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-20px" }}
      transition={{ duration: 0.4, delay: Math.min(index * 0.04, 0.2) }}
      className="gallery-piece"
    >
      <Link to={`/produit/${product.id}`} className="group block h-full">
        <div className="gallery-piece__frame">
          <div className="gallery-piece__mat">
            <img
              src={product.image}
              alt={displayName}
              loading="lazy"
              className="gallery-piece__image"
            />

            {(product.isNew || product.isSale) && (
              <div className="absolute left-3 top-3 z-10 flex gap-1.5 rtl:left-auto rtl:right-3">
                {product.isNew && (
                  <span className="bg-primary px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-primary-foreground">
                    {t("product.badgeNew")}
                  </span>
                )}
                {product.isSale && (
                  <span className="bg-accent px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-accent-foreground">
                    {t("product.badgeSale")}
                  </span>
                )}
              </div>
            )}

            <button type="button" onClick={handleAddToCart} className="gallery-piece__cta">
              <ShoppingBag className="h-4 w-4" />
              {t("product.addToCart")}
            </button>
          </div>
        </div>

        <div className="gallery-piece__label">
          <div className="min-w-0 flex-1">
            <h3 className="gallery-piece__title">{displayName}</h3>
            <p className="gallery-piece__meta">
              {t(`categories.${product.category}`, { defaultValue: product.category })}
            </p>
          </div>
          <p className="gallery-piece__price shrink-0">
            {product.price.toLocaleString()}
            <span className="gallery-piece__currency"> {t("common.currency")}</span>
          </p>
        </div>
      </Link>
    </motion.article>
  );
};

export default ProductCard;
