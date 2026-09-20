import { useTranslation } from "react-i18next";
import { Product } from "@/data/products";

export const useTranslatedProduct = (product: Product | null | undefined): Product | null => {
  const { t } = useTranslation();

  if (!product) return null;

  const features = t(`products.${product.id}.features`, {
    returnObjects: true,
  });

  return {
    ...product,
    name: t(`products.${product.id}.name`),
    description: t(`products.${product.id}.description`),
    features: Array.isArray(features) ? (features as string[]) : product.features,
  };
};

export const useProductTranslator = () => {
  const { t } = useTranslation();

  return (product: Product): Product => {
    const features = t(`products.${product.id}.features`, {
      returnObjects: true,
    });

    return {
      ...product,
      name: t(`products.${product.id}.name`),
      description: t(`products.${product.id}.description`),
      features: Array.isArray(features) ? (features as string[]) : product.features,
    };
  };
};
