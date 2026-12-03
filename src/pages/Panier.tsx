import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Trash2, Minus, Plus, ShoppingBag, CreditCard } from "lucide-react";
import { useTranslation } from "react-i18next";
import Layout from "@/components/layout/Layout";
import { useCart } from "@/contexts/CartContext";
import { useToast } from "@/hooks/use-toast";
import { useProductTranslator } from "@/hooks/useTranslatedProduct";
import { addCheckoutOrder } from "@/lib/casashopAdminStorage";

const Panier = () => {
  const { t } = useTranslation();
  const translateProduct = useProductTranslator();
  const { items, updateQuantity, removeFromCart, totalPrice, clearCart } = useCart();
  const { toast } = useToast();
  const [isCheckout, setIsCheckout] = useState(false);
  const [formData, setFormData] = useState({
    nom: "",
    prenom: "",
    telephone: "",
    adresse: "",
    ville: "",
    codePostal: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addCheckoutOrder({
      customerName: `${formData.prenom} ${formData.nom}`.trim(),
      phone: formData.telephone,
      address: [formData.adresse, formData.ville, formData.codePostal].filter(Boolean).join(", "),
      items: items.map((item) => ({
        id: item.product.id,
        name: translateProduct(item.product).name,
        quantity: item.quantity,
        unitPrice: item.product.price,
      })),
      total: totalPrice,
    });
    toast({
      title: t("cart.toastTitle"),
      description: t("cart.toastDesc"),
    });
    clearCart();
    setIsCheckout(false);
  };

  if (items.length === 0 && !isCheckout) {
    return (
      <Layout>
        <div className="container-custom section-padding text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-md mx-auto"
          >
            <div className="w-24 h-24 bg-secondary rounded-full flex items-center justify-center mx-auto mb-6">
              <ShoppingBag className="w-12 h-12 text-muted-foreground" />
            </div>
            <h1 className="text-2xl font-display font-bold text-foreground mb-4">
              {t("cart.emptyTitle")}
            </h1>
            <p className="text-muted-foreground mb-8">
              {t("cart.emptySubtitle")}
            </p>
            <Link to="/boutique">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-primary text-primary-foreground font-medium rounded-full"
              >
                {t("cart.discoverShop")}
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      {/* Breadcrumb */}
      <div className="bg-secondary py-4">
        <div className="container-custom">
          <Link
            to="/boutique"
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="w-4 h-4 rtl:rotate-180" />
            {t("cart.continueShopping")}
          </Link>
        </div>
      </div>

      <section className="section-padding">
        <div className="container-custom">
          <h1 className="mb-8 font-display text-4xl font-bold text-foreground md:text-5xl">
            {isCheckout ? t("cart.checkoutTitle") : t("cart.title")}
          </h1>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Cart Items or Checkout Form */}
            <div className="lg:col-span-2">
              {!isCheckout ? (
                <div className="space-y-6">
                  {items.map((item) => {
                    const product = translateProduct(item.product);
                    return (
                      <motion.div
                        key={item.product.id}
                        layout
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="flex gap-6 p-6 bg-card rounded-xl border border-border"
                      >
                        <div className="w-24 h-24 md:w-32 md:h-32 rounded-lg overflow-hidden bg-secondary flex-shrink-0">
                          <img
                            src={item.product.image}
                            alt={product.name}
                            className="w-full h-full object-cover"
                          />
                        </div>

                        <div className="flex-1 flex flex-col">
                          <div className="flex justify-between items-start mb-2">
                            <div>
                              <Link
                                to={`/produit/${item.product.id}`}
                                className="font-medium text-foreground hover:text-primary transition-colors"
                              >
                                {product.name}
                              </Link>
                              <p className="text-sm text-muted-foreground">
                                {item.product.brand}
                              </p>
                            </div>
                            <button
                              onClick={() => removeFromCart(item.product.id)}
                              className="p-2 text-muted-foreground hover:text-destructive transition-colors"
                            >
                              <Trash2 className="w-5 h-5" />
                            </button>
                          </div>

                          <div className="flex items-center justify-between mt-auto">
                            <div className="flex items-center border border-border rounded-lg">
                              <button
                                onClick={() =>
                                  updateQuantity(item.product.id, item.quantity - 1)
                                }
                                className="p-2 hover:bg-secondary transition-colors"
                              >
                                <Minus className="w-4 h-4" />
                              </button>
                              <span className="px-4 py-2 font-medium">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() =>
                                  updateQuantity(item.product.id, item.quantity + 1)
                                }
                                className="p-2 hover:bg-secondary transition-colors"
                              >
                                <Plus className="w-4 h-4" />
                              </button>
                            </div>

                            <p className="text-lg font-semibold text-foreground">
                              {(item.product.price * item.quantity).toLocaleString()}{" "}
                              {t("common.currency")}
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              ) : (
                <motion.form
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  onSubmit={handleSubmit}
                  className="space-y-6"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="nom" className="block text-sm font-medium mb-2">
                        {t("cart.lastName")}
                      </label>
                      <input
                        type="text"
                        id="nom"
                        name="nom"
                        value={formData.nom}
                        onChange={handleChange}
                        required
                        className="form-input"
                        placeholder={t("cart.lastNamePlaceholder")}
                      />
                    </div>
                    <div>
                      <label htmlFor="prenom" className="block text-sm font-medium mb-2">
                        {t("cart.firstName")}
                      </label>
                      <input
                        type="text"
                        id="prenom"
                        name="prenom"
                        value={formData.prenom}
                        onChange={handleChange}
                        required
                        className="form-input"
                        placeholder={t("cart.firstNamePlaceholder")}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="telephone" className="block text-sm font-medium mb-2">
                      {t("cart.phone")}
                    </label>
                    <input
                      type="tel"
                      id="telephone"
                      name="telephone"
                      value={formData.telephone}
                      onChange={handleChange}
                      required
                      className="form-input"
                      placeholder={t("cart.phonePlaceholder")}
                    />
                  </div>

                  <div>
                    <label htmlFor="adresse" className="block text-sm font-medium mb-2">
                      {t("cart.address")}
                    </label>
                    <input
                      type="text"
                      id="adresse"
                      name="adresse"
                      value={formData.adresse}
                      onChange={handleChange}
                      required
                      className="form-input"
                      placeholder={t("cart.addressPlaceholder")}
                    />
                  </div>

                  <div>
                    <label htmlFor="ville" className="block text-sm font-medium mb-2">
                      {t("cart.city")}
                    </label>
                    <input
                      type="text"
                      id="ville"
                      name="ville"
                      value={formData.ville}
                      onChange={handleChange}
                      required
                      className="form-input"
                      placeholder={t("cart.cityPlaceholder")}
                    />
                  </div>

                  <div>
                    <label htmlFor="codePostal" className="block text-sm font-medium mb-2">
                      {t("cart.postalCode")}
                    </label>
                    <input
                      type="text"
                      id="codePostal"
                      name="codePostal"
                      value={formData.codePostal}
                      onChange={handleChange}
                      required
                      className="form-input"
                      placeholder={t("cart.postalCodePlaceholder")}
                    />
                  </div>
                </motion.form>
              )}
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="sticky top-28 bg-card rounded-xl border border-border p-6">
                <h2 className="mb-6 font-display text-2xl font-bold text-foreground md:text-3xl">
                  {t("cart.products")}
                </h2>

                <div className="space-y-4 mb-6">
                  {items.map((item) => {
                    const product = translateProduct(item.product);
                    return (
                      <div key={item.product.id} className="flex justify-between">
                        <span className="text-accent">
                          {product.name} × {item.quantity}
                        </span>
                        <span className="font-medium">
                          {(item.product.price * item.quantity).toLocaleString()}{" "}
                          {t("common.currency")}
                        </span>
                      </div>
                    );
                  })}
                </div>

                <div className="border-t border-border pt-4 mb-4">
                  <div className="flex justify-between text-muted-foreground mb-2">
                    <span>{t("cart.subtotal")}</span>
                    <span className="text-accent font-medium">
                      {totalPrice.toLocaleString()} {t("common.currency")}
                    </span>
                  </div>
                </div>

                <div className="border-t border-border pt-4 mb-6">
                  <div className="flex justify-between text-lg font-bold">
                    <span>{t("cart.total")}</span>
                    <span className="text-accent">
                      {totalPrice.toLocaleString()} {t("common.currency")}
                    </span>
                  </div>
                </div>

                {/* Payment Method */}
                <div className="mb-6">
                  <label className="flex items-center gap-3 p-4 border border-border rounded-lg cursor-pointer bg-secondary/50">
                    <input
                      type="radio"
                      name="payment"
                      defaultChecked
                      className="w-4 h-4 text-accent"
                    />
                    <span className="font-medium">{t("cart.paymentCod")}</span>
                  </label>
                </div>

                {!isCheckout ? (
                  <motion.button
                    onClick={() => setIsCheckout(true)}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full py-4 bg-accent text-accent-foreground font-medium rounded-lg flex items-center justify-center gap-2"
                  >
                    <CreditCard className="w-5 h-5" />
                    {t("cart.proceed")}
                  </motion.button>
                ) : (
                  <motion.button
                    onClick={handleSubmit}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full py-4 bg-accent text-accent-foreground font-medium rounded-lg uppercase tracking-wider"
                  >
                    {t("cart.placeOrder")}
                  </motion.button>
                )}

                {isCheckout && (
                  <button
                    onClick={() => setIsCheckout(false)}
                    className="w-full mt-4 py-3 border border-border rounded-lg text-muted-foreground hover:bg-secondary transition-colors"
                  >
                    {t("cart.backToCart")}
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Panier;
