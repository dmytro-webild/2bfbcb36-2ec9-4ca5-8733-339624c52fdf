import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import SpatialCardSlider, { type SpatialCardItem } from "@/components/showcase/SpatialCardSlider";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type Service = {
  title: string;
  description?: string;
  button?: { text: string; href: string };
  imageSrc?: string;
  imageAlt?: string;
};

type ServicesGhostListProps = {
  tag?: string;
  items?: Service[];
  description?: string;
  ariaLabel?: string;
  className?: string;
};

const DEFAULT_ITEMS: Service[] = [
  {
    title: "Custom Dressmaking",
    description: "One-of-a-kind gowns crafted from sketch to stitch with luxury fabrics.",
    button: { text: "Inquire on WhatsApp", href: "https://wa.me/12676806578" },
    imageSrc: "https://storage.googleapis.com/webild/users/user_3MEwysOv31t7f9Ov9oDsUF6BXKv/uploaded-1797530386156-i87cpo4j.jpg?_wi=1",
    imageAlt: "Custom Dressmaking by Ana Oliveira at Singer sewing machine",
  },
  {
    title: "Precision Tailoring",
    description: "Expert re-fitting for jackets, trousers, coats, and luxury everyday wear.",
    button: { text: "Inquire on WhatsApp", href: "https://wa.me/12676806578" },
    imageSrc: "https://storage.googleapis.com/webild/users/user_3MEwysOv31t7f9Ov9oDsUF6BXKv/uploaded-1797530386157-qgs83ftr.jpg?_wi=1",
    imageAlt: "Precision Tailoring on industrial sewing machine",
  },
  {
    title: "Special Occasion",
    description: "Bespoke evening dresses, gala gowns, and cocktail attire shaped perfectly.",
    button: { text: "Inquire on WhatsApp", href: "https://wa.me/12676806578" },
    imageSrc: "https://img.b2bpic.net/free-photo/fashionable-modern-rococo-style_23-2151916436.jpg?_wi=1",
    imageAlt: "Bespoke evening gowns and special occasion dressmaking",
  },
  {
    title: "Bridal Alterations",
    description: "Intricate wedding gown fittings, bodice adjustments, and delicate lace repair.",
    button: { text: "Inquire on WhatsApp", href: "https://wa.me/12676806578" },
    imageSrc: "https://images.pexels.com/photos/36611026/pexels-photo-36611026.jpeg?auto=compress&cs=tinysrgb&h=650&w=940&_wi=1",
    imageAlt: "Bridal gown alterations and lace fitting",
  },
  {
    title: "Garment Restyling",
    description: "Transform vintage pieces and family heirlooms into modern tailored silhouettes.",
    button: { text: "Inquire on WhatsApp", href: "https://wa.me/12676806578" },
    imageSrc: "https://storage.googleapis.com/webild/users/user_3MEwysOv31t7f9Ov9oDsUF6BXKv/uploaded-1797530386158-50kmz7nt.jpg?_wi=1",
    imageAlt: "Garment restyling with tailor scissors and pattern design",
  },
];

const ServicesGhostList = ({
  tag = "Tailoring Services",
  items = DEFAULT_ITEMS,
  description = "Every garment receives individual fitting and hand-finished seams.",
  ariaLabel,
  className,
}: ServicesGhostListProps) => {
  const reduce = useReducedMotion();
  const typing = (tag?.length ?? 0) * 0.02;

  const cardItems: SpatialCardItem[] = (items.length ? items : DEFAULT_ITEMS).map((item, idx) => ({
    title: item.title,
    description: item.description,
    button: item.button,
    imageSrc: item.imageSrc || DEFAULT_ITEMS[idx % DEFAULT_ITEMS.length]?.imageSrc || "https://img.b2bpic.net/free-photo/high-angle-pink-thread-rolls-with-ribbon-textile_23-2148614737.jpg",
    imageAlt: item.imageAlt || item.title,
  }));

  return (
    <section
      aria-label={ariaLabel ?? tag ?? "Services"}
      className={cn("relative py-[var(--section-space)] text-foreground overflow-hidden", className)}
    >
      <div className="kit-glass mx-auto flex w-[var(--container)] flex-col gap-[clamp(1.5rem,3vw,2.5rem)] p-[1.375rem] lg:p-[clamp(2rem,3.5vw,3.5rem)]">
        <div className="flex flex-col gap-3">
          {tag && (
            <div className="flex flex-wrap items-center gap-x-[14px] gap-y-1 font-mono text-[length:var(--text-label)] uppercase leading-[1.5] tracking-[var(--label-tracking)]">
              <motion.p
                initial={reduce ? false : { clipPath: "inset(0 100% 0 0)" }}
                whileInView={{ clipPath: "inset(0 0% 0 0)" }}
                viewport={{ once: true }}
                transition={{ duration: typing, ease: "linear" }}
                className="whitespace-nowrap text-foreground font-mono"
              >
                {tag}
              </motion.p>
            </div>
          )}
          {description && (
            <p className="max-w-[36em] text-[length:var(--text-body)] leading-[1.45] text-muted-foreground">
              {description}
            </p>
          )}
        </div>

        <div className="w-full mt-2">
          <SpatialCardSlider items={cardItems} ariaLabel={tag ?? "Tailoring Services"} />
        </div>
      </div>
    </section>
  );
};

export default ServicesGhostList;
