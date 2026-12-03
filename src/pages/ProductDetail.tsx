import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Heart,
  Share2,
  Star,
  Truck,
  Shield,
  RotateCcw,
  Minus,
  Plus,
  ShoppingBag,
  Check,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import Layout from "@/components/layout/Layout";
import ProductCard from "@/components/products/ProductCard";
import { getProductById, products } from "@/data/products";
import { useCart } from "@/contexts/CartContext";
import { useToast } from "@/hooks/use-toast";
import { useTranslatedProduct } from "@/hooks/useTranslatedProduct";

const ProductDetail = () => {
  const { id } = useParams<{ id: string }>();
  const { t } = useTranslation();
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0);
  const { addToCart } = useCart();
  const { toast } = useToast();

  const product = getProductById(id || "");
  const translated = useTranslatedProduct(product);
  const gallery = product?.images?.length ? product.images : product ? [product.image] : [];

  useEffect(() => {
    setActiveImage(0);
    setQuantity(1);
  }, [id]);

  if (!product || !translated) {
    return (
      <Layout>
        <div className="container-custom section-padding text-center">
          <h1 className="mb-4 font-display text-3xl font-bold">{t("product.notFound")}</h1>
          <Link to="/boutique" className="text-accent hover:underline">
            {t("product.backToShop")}
          </Link>
        </div>
      </Layout>
    );
  }

  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }
    toast({
      title: t("product.toastAdded"),
      description: t("product.toastAddedDesc", {
        qty: quantity,
        name: translated.name,
      }),
    });
  };

  return (
    <Layout>
      <div className="border-b border-border/60 bg-secondary/60 py-5">
        <div className="container-custom">
          <Link
            to="/boutique"
            className="inline-flex items-center gap-2 text-base text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-5 w-5 rtl:rotate-180" />
            {t("product.backToShop")}
          </Link>
        </div>
      </div>

      <section className="py-10 md:py-16 lg:py-20">
        <div className="container-custom">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-2 lg:gap-16 xl:gap-20">
            {/* Image */}
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              animate={{ opacity: 1, x: 0 }}
              className="relative space-y-4"
            >
              <div className="relative">
                <div className="relative aspect-square overflow-hidden rounded-[1.75rem] bg-secondary">
                  <motion.img
                    key={gallery[activeImage]}
                    src={gallery[activeImage]}
                    alt={translated.name}
                    className="h-full w-full scale-[1.12] object-contain"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                  />
                </div>

                <div className="absolute left-5 top-5 z-10 flex flex-col gap-2 rtl:left-auto rtl:right-5">
                  {product.isNew && (
                    <span className="rounded-full bg-primary px-4 py-1.5 text-sm font-medium text-primary-foreground shadow-sm">
                      {t("product.badgeNew")}
                    </span>
                  )}
                  {product.isSale && (
                    <span className="rounded-full bg-accent px-4 py-1.5 text-sm font-medium text-accent-foreground shadow-sm">
                      {t("product.badgeSale")}
                    </span>
                  )}
                </div>

                <div className="absolute right-5 top-5 z-10 flex flex-col gap-3 rtl:left-5 rtl:right-auto">
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.94 }}
                    className="flex h-12 w-12 items-center justify-center rounded-full bg-background shadow-md"
                    aria-label="Wishlist"
                  >
                    <Heart className="h-5 w-5" />
                  </motion.button>
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.94 }}
                    className="flex h-12 w-12 items-center justify-center rounded-full bg-background shadow-md"
                    aria-label="Share"
                  >
                    <Share2 className="h-5 w-5" />
                  </motion.button>
                </div>
              </div>

              {gallery.length > 1 && (
                <div className="grid grid-cols-4 gap-3 sm:grid-cols-5">
                  {gallery.map((src, i) => (
                    <button
                      key={src}
                      type="button"
                      onClick={() => setActiveImage(i)}
                      className={`aspect-square overflow-hidden rounded-2xl bg-white transition-all ${
                        activeImage === i
                          ? "ring-2 ring-primary ring-offset-2"
                          : "ring-1 ring-border/70 hover:ring-primary/40"
                      }`}
                    >
                      <img
                        src={src}
                        alt={`${translated.name} ${i + 1}`}
                        className="h-full w-full scale-110 object-contain"
                      />
                    </button>
                  ))}
                </div>
              )}
            </motion.div>

            {/* Info — larger type & controls like the reference */}
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex flex-col lg:pt-2"
            >
              <p className="mb-3 text-sm font-medium uppercase tracking-[0.18em] text-muted-foreground md:text-base">
                {product.brand}
              </p>

              <h1 className="mb-6 font-display text-4xl font-bold leading-[1.1] text-foreground md:text-5xl lg:text-[3.5rem]">
                {translated.name}
              </h1>

              <div className="mb-7 flex items-center gap-3">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`h-6 w-6 ${
                        i < Math.floor(product.rating)
                          ? "fill-gold text-gold"
                          : "text-muted"
                      }`}
                    />
                  ))}
                </div>
                <span className="text-base text-muted-foreground md:text-lg">
                  {t("product.reviewsCount", { count: product.reviews })}
                </span>
              </div>

              <div className="mb-7 flex flex-wrap items-baseline gap-4">
                <span className="text-4xl font-bold tracking-tight text-foreground md:text-5xl">
                  {product.price.toLocaleString()} {t("common.currency")}
                </span>
                {product.originalPrice && (
                  <span className="text-2xl text-muted-foreground line-through md:text-3xl">
                    {product.originalPrice.toLocaleString()} {t("common.currency")}
                  </span>
                )}
              </div>

              <p className="mb-9 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg md:leading-8">
                {translated.description}
              </p>

              <div className="mb-10">
                <h3 className="mb-4 text-lg font-semibold text-foreground md:text-xl">
                  {t("product.features")}
                </h3>
                <ul className="space-y-3">
                  {translated.features.map((feature, index) => (
                    <li
                      key={index}
                      className="flex items-center gap-3 text-base text-muted-foreground md:text-lg"
                    >
                      <Check className="h-5 w-5 shrink-0 text-accent" strokeWidth={2.5} />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-stretch">
                <div className="flex items-center justify-between rounded-2xl border border-border bg-secondary/40 sm:w-[160px]">
                  <button
                    type="button"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-5 py-4 transition-colors hover:text-primary"
                    aria-label="Decrease quantity"
                  >
                    <Minus className="h-5 w-5" />
                  </button>
                  <span className="min-w-[2ch] text-center text-xl font-semibold">{quantity}</span>
                  <button
                    type="button"
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-5 py-4 transition-colors hover:text-primary"
                    aria-label="Increase quantity"
                  >
                    <Plus className="h-5 w-5" />
                  </button>
                </div>

                <motion.button
                  type="button"
                  onClick={handleAddToCart}
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  className="flex flex-1 items-center justify-center gap-3 rounded-2xl bg-primary px-8 py-4 text-lg font-semibold text-primary-foreground transition-colors hover:bg-primary/90 md:text-xl"
                >
                  <ShoppingBag className="h-6 w-6" />
                  {t("product.addToCart")}
                </motion.button>
              </div>

              <div className="grid grid-cols-1 gap-6 border-t border-border pt-8 sm:grid-cols-3 sm:gap-4">
                <div className="flex items-center gap-3">
                  <Truck className="h-6 w-6 shrink-0 text-accent" />
                  <div>
                    <p className="text-base font-semibold">{t("product.shipping")}</p>
                    <p className="text-sm text-muted-foreground">{t("product.shippingNote")}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Shield className="h-6 w-6 shrink-0 text-accent" />
                  <div>
                    <p className="text-base font-semibold">{t("product.warranty")}</p>
                    <p className="text-sm text-muted-foreground">{t("product.warrantyNote")}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <RotateCcw className="h-6 w-6 shrink-0 text-accent" />
                  <div>
                    <p className="text-base font-semibold">{t("product.returns")}</p>
                    <p className="text-sm text-muted-foreground">{t("product.returnsNote")}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {relatedProducts.length > 0 && (
        <section className="section-padding bg-secondary/50">
          <div className="container-custom">
            <h2 className="mb-10 font-display text-3xl font-bold text-foreground md:text-4xl">
              {t("product.related")}
            </h2>
            <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 md:gap-8 lg:grid-cols-4">
              {relatedProducts.map((related, index) => (
                <ProductCard key={related.id} product={related} index={index} variant="classic" />
              ))}
            </div>
          </div>
        </section>
      )}
    </Layout>
  );
};

export default ProductDetail;
