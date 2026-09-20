import { useTranslation } from "react-i18next";

const HomeMarquee = () => {
  const { t } = useTranslation();
  const items = t("home.marquee.items", { returnObjects: true }) as string[];
  const line = Array.isArray(items) ? items : [];
  const loop = [...line, ...line];

  return (
    <div className="overflow-hidden border-y border-border bg-foreground text-background py-3.5">
      <div className="flex w-max animate-[marquee_28s_linear_infinite] gap-10 whitespace-nowrap">
        {loop.map((item, i) => (
          <span key={`${item}-${i}`} className="inline-flex items-center gap-10 text-xs font-medium uppercase tracking-[0.22em]">
            <span>{item}</span>
            <span className="text-accent" aria-hidden>
              ◆
            </span>
          </span>
        ))}
      </div>
    </div>
  );
};

export default HomeMarquee;
