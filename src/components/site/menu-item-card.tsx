import { Badge } from "@/components/ui/badge";
import { formatPrice, type MenuItem } from "@/config/menu";

import { WhatsAppButton } from "./whatsapp-button";

export function MenuItemCard({ item, category }: { item: MenuItem; category: string }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-lg border bg-card shadow-card transition-transform duration-300 hover:-translate-y-1">
      <div className="relative aspect-4/3 overflow-hidden">
        <img
          src={item.image}
          alt={item.demo ? `Foto ilustrativa de ${category.toLowerCase()}` : item.name}
          loading="lazy"
          width={1000}
          height={750}
          className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {item.demo ? (
          <Badge className="absolute top-3 left-3 bg-accent text-accent-foreground hover:bg-accent">
            Item demonstrativo
          </Badge>
        ) : null}
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
          <h3 className="min-w-0 text-2xl leading-tight">{item.name}</h3>
          <p
            className={
              item.price === null
                ? "shrink-0 pt-1 text-sm font-semibold text-muted-foreground"
                : "shrink-0 font-display text-2xl text-accent"
            }
          >
            {formatPrice(item.price)}
          </p>
        </div>
        <p className="flex-1 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
        <WhatsAppButton product={item.name} className="w-full">
          Pedir pelo WhatsApp
        </WhatsAppButton>
      </div>
    </article>
  );
}
