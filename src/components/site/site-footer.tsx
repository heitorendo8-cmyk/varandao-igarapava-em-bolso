import { Link } from "@tanstack/react-router";
import { Clock, MapPin, Phone } from "lucide-react";

import { directionsUrl, fullAddress, site, whatsappLink } from "@/config/site";

import { FacebookIcon, InstagramIcon } from "./icons";
import { Logo } from "./logo";
import { OpeningHoursList } from "./opening-hours";

const footerLink = "text-muted-foreground transition-colors hover:text-accent";

export function SiteFooter() {
  const socials = [
    { href: site.social.instagram, label: "Instagram", Icon: InstagramIcon },
    { href: site.social.facebook, label: "Facebook", Icon: FacebookIcon },
  ].filter((social) => social.href);

  return (
    <footer className="border-t-4 border-primary bg-wood">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1.2fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
            {site.slogan} Hambúrgueres, churrascos e porções em {site.city}.
          </p>
          {socials.length > 0 ? (
            <div className="mt-5 flex gap-3">
              {socials.map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex size-10 items-center justify-center rounded-full border text-foreground transition-colors hover:border-accent hover:text-accent"
                >
                  <Icon className="size-5" />
                </a>
              ))}
            </div>
          ) : null}
        </div>

        <nav aria-label="Rodapé">
          <p className="font-display text-lg uppercase tracking-wider text-accent">Navegação</p>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <Link to="/" className={footerLink}>
                Início
              </Link>
            </li>
            <li>
              <Link to="/cardapio" className={footerLink}>
                Cardápio
              </Link>
            </li>
            <li>
              <Link to="/" hash="sobre" className={footerLink}>
                Sobre nós
              </Link>
            </li>
            <li>
              <Link to="/" hash="avaliacoes" className={footerLink}>
                Avaliações
              </Link>
            </li>
            <li>
              <Link to="/" hash="localizacao" className={footerLink}>
                Localização
              </Link>
            </li>
          </ul>
        </nav>

        <div>
          <p className="font-display text-lg uppercase tracking-wider text-accent">Contato</p>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex gap-2">
              <MapPin className="mt-0.5 size-4 shrink-0 text-primary-glow" />
              <a href={directionsUrl} target="_blank" rel="noopener noreferrer" className={footerLink}>
                {fullAddress}
              </a>
            </li>
            <li className="flex gap-2">
              <Phone className="mt-0.5 size-4 shrink-0 text-primary-glow" />
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className={footerLink}>
                {site.phoneDisplay} (telefone e WhatsApp)
              </a>
            </li>
          </ul>
        </div>

        <div>
          <p className="flex items-center gap-2 font-display text-lg uppercase tracking-wider text-accent">
            <Clock className="size-4" /> Horário
          </p>
          <div className="mt-2 text-muted-foreground">
            <OpeningHoursList compact />
          </div>
        </div>
      </div>
      <div className="border-t border-border/60">
        <p className="mx-auto max-w-6xl px-4 py-5 pb-28 text-center text-xs text-muted-foreground sm:px-6 lg:pb-5">
          © {new Date().getFullYear()} {site.name} · {site.city}. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}
