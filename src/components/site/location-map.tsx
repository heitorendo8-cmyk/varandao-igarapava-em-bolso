import { MapPin } from "lucide-react";

import { fullAddress, mapsEmbedQuery, site } from "@/config/site";

/** Mapa do Google com o endereço do restaurante. */
export function LocationMap() {
  const key = import.meta.env["VITE_LOVABLE_CONNECTOR_GOOGLE_MAPS_BROWSER_KEY"] as
    | string
    | undefined;

  if (!key) {
    return (
      <div className="flex h-full min-h-80 flex-col items-center justify-center gap-3 bg-wood p-8 text-center">
        <MapPin className="size-10 text-accent" />
        <p className="font-display text-2xl uppercase">{site.name}</p>
        <p className="max-w-sm text-muted-foreground">{fullAddress}</p>
      </div>
    );
  }

  return (
    <iframe
      title={`Mapa: ${site.name} em ${site.city}`}
      src={`https://www.google.com/maps/embed/v1/place?key=${key}&q=${mapsEmbedQuery}&zoom=16&language=pt-BR&region=BR`}
      loading="lazy"
      allowFullScreen
      referrerPolicy="strict-origin-when-cross-origin"
      className="h-full min-h-80 w-full border-0"
    />
  );
}
