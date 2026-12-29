import { Badge } from "@/components/ui/badge";
import { formatPrice, startingPrice, type MenuItem } from "@/config/menu";

import { WhatsAppButton } from "./whatsapp-button";

export function MenuItemCard({ item }: { item: MenuItem }) {
  const options = item.options ?? [];
  const price = startingPrice(item);

  return (
    <article className="flex h-full flex-col gap-4 rounded-lg border bg-card p-4 shadow-card transition-transform duration-300 hover:-translate-y-1 sm:p-5">
      <div className="grid flex-1 grid-cols-[minmax(0,1fr)_auto] items-start gap-4">
        <div className="min-w-0">
          {item.popular || item.demo ? (
            <Badge className="mb-2 bg-accent text-accent-foreground hover:bg-accent">
              {item.demo ? "Item demonstrativo" : "Mais pedido"}
            </Badge>
          ) : null}
          <h3 className="text-xl leading-tight sm:text-2xl">{item.name}</h3>
          {item.description ? (
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
          ) : null}
          {options.length > 0 ? (
            <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm">
              {options.map((option) => (
                <li key={option.name}>
                  {option.name}{" "}
                  <span className="font-semibold text-accent">{formatPrice(option.price)}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p
              className={
                price === null
                  ? "mt-3 text-sm font-semibold text-muted-foreground"
                  : "mt-3 font-display text-2xl text-accent"
              }
            >
              {formatPrice(price)}
            </p>
          )}
        </div>
        {item.image ? (
          <img
            src={item.image}
            alt={item.name}
            loading="lazy"
            width={800}
            height={800}
            className="size-24 shrink-0 rounded-md object-cover sm:size-28"
          />
        ) : null}
      </div>
      {options.length > 0 ? (
        <div className="grid gap-2 sm:grid-cols-2">
          {options.map((option) => (
            <WhatsAppButton
              key={option.name}
              product={`${item.name} (${option.name})`}
              className="w-full"
            >
              Pedir {option.name.toLowerCase()}
            </WhatsAppButton>
          ))}
        </div>
      ) : (
        <WhatsAppButton product={item.name} className="w-full">
          Pedir pelo WhatsApp
        </WhatsAppButton>
      )}
    </article>
  );
}
