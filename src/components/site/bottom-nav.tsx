import { Link } from "@tanstack/react-router";
import { Clock, Home, MapPin, UtensilsCrossed } from "lucide-react";

import { whatsappLink } from "@/config/site";

import { WhatsAppIcon } from "./icons";

const tab =
  "flex flex-col items-center justify-center gap-1 text-[0.68rem] font-semibold tracking-wide text-muted-foreground transition-colors active:text-accent [&_svg]:size-5";

/** Barra fixa no rodapé do celular, como a de um aplicativo. */
export function BottomNav() {
  return (
    <nav
      aria-label="Atalhos"
      className="fixed inset-x-0 bottom-0 z-40 border-t bg-card/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md lg:hidden"
    >
      <ul className="mx-auto grid h-16 max-w-md grid-cols-5">
        <li className="contents">
          <Link
            to="/"
            className={tab}
            activeOptions={{ exact: true, includeHash: false }}
            activeProps={{ className: "text-accent" }}
          >
            <Home /> Início
          </Link>
        </li>
        <li className="contents">
          <Link to="/cardapio" className={tab} activeProps={{ className: "text-accent" }}>
            <UtensilsCrossed /> Cardápio
          </Link>
        </li>
        <li className="relative flex justify-center">
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="absolute -top-5 flex flex-col items-center gap-1 text-[0.68rem] font-bold tracking-wide text-foreground"
          >
            <span className="flex size-14 items-center justify-center rounded-full bg-whatsapp text-whatsapp-foreground shadow-card ring-4 ring-background">
              <WhatsAppIcon className="size-7" />
            </span>
            Pedir
          </a>
        </li>
        <li className="contents">
          <Link to="/" hash="horarios" className={tab}>
            <Clock /> Horários
          </Link>
        </li>
        <li className="contents">
          <Link to="/" hash="localizacao" className={tab}>
            <MapPin /> Como chegar
          </Link>
        </li>
      </ul>
    </nav>
  );
}
