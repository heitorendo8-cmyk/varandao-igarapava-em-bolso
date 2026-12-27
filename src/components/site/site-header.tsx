import { Link } from "@tanstack/react-router";
import { Logo } from "./logo";
import { OpenStatus } from "./opening-hours";
import { WhatsAppButton } from "./whatsapp-button";

const sections = [
  { hash: "sobre", label: "Sobre" },
  { hash: "avaliacoes", label: "Avaliações" },
  { hash: "horarios", label: "Horários" },
  { hash: "localizacao", label: "Localização" },
] as const;

const linkClass =
  "font-display text-sm uppercase tracking-widest text-foreground/80 transition-colors hover:text-accent";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-border/60 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 lg:h-18 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link to="/" aria-label="Varandão do Gordinho — início">
          <Logo />
        </Link>

        <nav aria-label="Principal" className="hidden items-center gap-7 lg:flex">
          <Link to="/" className={linkClass} activeOptions={{ exact: true, includeHash: true }}>
            Início
          </Link>
          <Link to="/cardapio" className={linkClass} activeProps={{ className: "text-accent" }}>
            Cardápio
          </Link>
          {sections.map((section) => (
            <Link key={section.hash} to="/" hash={section.hash} className={linkClass}>
              {section.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <OpenStatus className="hidden min-[400px]:inline-flex lg:hidden xl:inline-flex" short />
          <WhatsAppButton variant="ember" className="hidden lg:inline-flex">
            Fazer pedido
          </WhatsAppButton>
        </div>
      </div>
    </header>
  );
}
