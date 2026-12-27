import type { ReactNode } from "react";

import { Button, type ButtonProps } from "@/components/ui/button";
import { whatsappLink } from "@/config/site";

import { WhatsAppIcon } from "./icons";

/** Botão que abre o WhatsApp do restaurante; com `product`, a mensagem já cita o item. */
export function WhatsAppButton({
  product,
  children,
  variant = "whatsapp",
  size,
  className,
}: {
  product?: string;
  children: ReactNode;
  variant?: ButtonProps["variant"];
  size?: ButtonProps["size"];
  className?: string;
}) {
  return (
    <Button asChild variant={variant} {...(size ? { size } : {})} {...(className ? { className } : {})}>
      <a href={whatsappLink(product)} target="_blank" rel="noopener noreferrer">
        <WhatsAppIcon />
        {children}
      </a>
    </Button>
  );
}

export function FloatingWhatsApp() {
  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Fazer pedido pelo WhatsApp"
      className="fixed right-6 bottom-6 z-40 hidden size-14 lg:flex items-center justify-center rounded-full bg-whatsapp text-whatsapp-foreground shadow-card ring-4 ring-background/60 transition-transform hover:scale-105 focus-visible:outline-hidden focus-visible:ring-accent"
    >
      <WhatsAppIcon className="size-7" />
    </a>
  );
}
