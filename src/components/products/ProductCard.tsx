import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Heart, Star, ShoppingBag } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Product } from "@/data/products";
import { useCart } from "@/contexts/CartContext";
import { useTranslatedProduct } from "@/hooks/useTranslatedProduct";

interface ProductCardProps {
  product: Product;
  index?: number;
}

const ProductCard = ({ product, index = 0 }: ProductCardProps) => {
  const { addToCart } = useCart();
  const { t } = useTranslation();
  const translated = useTranslatedProduct(product);
  const displayName = translated?.name ?? product.name;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Link to={`/produit/${product.id}`} className="block group">
        <div className="product-card">
          {/* Image container */}
          <div className="relative aspect-square overflow-hidden bg-secondary">
            <img
              src={product.image}
              alt={displayName}
              className="product-image w-full h-full object-cover"
            />
            
            {/* Badges */}
            <div className="absolute top-4 left-4 flex flex-col gap-2 rtl:left-auto rtl:right-4">
              {product.isNew && (
                <span className="px-3 py-1 bg-primary text-primary-foreground text-xs font-medium rounded-full">
                  {t("product.badgeNew")}
                </span>
              )}
              {product.isSale && (
                <span className="px-3 py-1 bg-accent text-accent-foreground text-xs font-medium rounded-full">
                  {t("product.badgeSale")}
                </span>
              )}
            </div>

            {/* Quick actions */}
            <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rtl:right-auto rtl:left-4">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="p-2 bg-background rounded-full shadow-lg hover:bg-accent hover:text-accent-foreground transition-colors"
              >
                <Heart className="w-5 h-5" />
              </motion.button>
            </div>

            {/* Add to cart button */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              whileHover={{ y: 0, opacity: 1 }}
              className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-300"
            >
              <motion.button
                onClick={handleAddToCart}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-3 bg-primary text-primary-foreground font-medium rounded-lg flex items-center justify-center gap-2 hover:bg-primary/90 transition-colors"
              >
                <ShoppingBag className="w-4 h-4" />
                {t("product.addToCart")}
              </motion.button>
            </motion.div>
          </div>

          {/* Product info */}
          <div className="p-5">
            <p className="text-sm text-muted-foreground mb-1">{product.brand}</p>
            <h3 className="font-medium text-foreground group-hover:text-primary transition-colors mb-2 line-clamp-1">
              {displayName}
            </h3>
            
            {/* Rating */}
            <div className="flex items-center gap-1 mb-3">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-4 h-4 ${
                    i < Math.floor(product.rating)
                      ? "fill-gold text-gold"
                      : "text-muted"
                  }`}
                />
              ))}
              <span className="text-sm text-muted-foreground ml-1 rtl:ml-0 rtl:mr-1">
                ({product.reviews})
              </span>
            </div>

            {/* Price */}
            <div className="flex items-center gap-2">
              <span className="text-lg font-semibold text-foreground">
                {product.price.toLocaleString()} {t("common.currency")}
              </span>
              {product.originalPrice && (
                <span className="text-sm text-muted-foreground line-through">
                  {product.originalPrice.toLocaleString()} {t("common.currency")}
                </span>
              )}
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default ProductCard;
