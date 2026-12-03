import { useTranslation } from "react-i18next";
import { Product } from "@/data/products";

const isMissingKey = (value: string, key: string) =>
  !value || value === key || value.startsWith("products.");

export const useTranslatedProduct = (product: Product | null | undefined): Product | null => {
  const { t } = useTranslation();

  if (!product) return null;

  const nameKey = `products.${product.id}.name`;
  const descKey = `products.${product.id}.description`;
  const name = t(nameKey);
  const description = t(descKey);
  const features = t(`products.${product.id}.features`, {
    returnObjects: true,
  });

  return {
    ...product,
    name: isMissingKey(name, nameKey) ? product.name : name,
    description: isMissingKey(description, descKey) ? product.description : description,
    features: Array.isArray(features) ? (features as string[]) : product.features,
  };
};

export const useProductTranslator = () => {
  const { t } = useTranslation();

  return (product: Product): Product => {
    const nameKey = `products.${product.id}.name`;
    const descKey = `products.${product.id}.description`;
    const name = t(nameKey);
    const description = t(descKey);
    const features = t(`products.${product.id}.features`, {
      returnObjects: true,
    });

    return {
      ...product,
      name: isMissingKey(name, nameKey) ? product.name : name,
      description: isMissingKey(description, descKey) ? product.description : description,
      features: Array.isArray(features) ? (features as string[]) : product.features,
    };
  };
};
