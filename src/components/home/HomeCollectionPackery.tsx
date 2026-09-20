import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useTranslation } from "react-i18next";
import livingRoom from "@/assets/categories/living-room.jpg";
import diningRoom from "@/assets/categories/dining-room.jpg";
import bedroom from "@/assets/categories/bedroom.jpg";
import decor from "@/assets/categories/decor.jpg";

const tiles = [
  { id: "salon", image: livingRoom, className: "md:col-span-2 md:row-span-2 min-h-[320px] md:min-h-[520px]" },
  { id: "salle-a-manger", image: diningRoom, className: "min-h-[240px]" },
  { id: "chambre", image: bedroom, className: "min-h-[240px]" },
  { id: "decoration", image: decor, className: "md:col-span-2 min-h-[240px]" },
] as const;

const HomeCollectionPackery = () => {
  const { t } = useTranslation();

  return (
    <section className="section-padding">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-10 flex flex-col justify-between gap-4 md:mb-14 md:flex-row md:items-end"
        >
          <div>
            <p className="mb-2 text-sm font-medium uppercase tracking-[0.2em] text-accent">
              {t("home.exploreCategory")}
            </p>
            <h2 className="font-display text-3xl font-bold text-foreground md:text-5xl">
              {t("home.ourCollections")}
            </h2>
          </div>
          <Link
            to="/collections"
            className="inline-flex items-center gap-2 text-sm font-medium text-primary transition hover:text-accent"
          >
            {t("home.viewAll")}
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-4 md:grid-rows-2">
          {tiles.map((tile, index) => (
            <motion.div
              key={tile.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.07 }}
              className={tile.className}
            >
              <Link
                to={`/boutique?category=${tile.id}`}
                className="group relative block h-full overflow-hidden rounded-2xl"
              >
                <img
                  src={tile.image}
                  alt={t(`categories.${tile.id}`)}
                  className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5 md:p-7">
                  <div>
                    <h3 className="font-display text-2xl font-semibold text-primary-foreground md:text-3xl">
                      {t(`categories.${tile.id}`)}
                    </h3>
                    <p className="mt-1 text-sm text-primary-foreground/75">
                      {t("home.packeryShop")}
                    </p>
                  </div>
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-foreground text-primary opacity-0 transition group-hover:opacity-100">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HomeCollectionPackery;
