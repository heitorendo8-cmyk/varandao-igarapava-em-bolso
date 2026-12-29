import { useEffect, useState } from "react";

import { formatHour, isOpenAt, nowInSaoPaulo, openingHours } from "@/config/site";
import { cn } from "@/lib/utils";

/** Dia e situação atuais; só são conhecidos no navegador do visitante. */
function useNow() {
  const [now, setNow] = useState<{ weekday: number; open: boolean } | null>(null);
  useEffect(() => {
    const update = () => {
      const { weekday, minutes } = nowInSaoPaulo();
      setNow({ weekday, open: isOpenAt(weekday, minutes) });
    };
    update();
    const timer = window.setInterval(update, 60_000);
    return () => window.clearInterval(timer);
  }, []);
  return now;
}

export function OpenStatus({ className, short = false }: { className?: string; short?: boolean }) {
  const now = useNow();
  if (!now) return null;
  const today = openingHours[now.weekday];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border px-3 py-1 text-sm font-semibold",
        now.open ? "border-whatsapp/50 text-whatsapp" : "border-border text-muted-foreground",
        className,
      )}
    >
      <span className={cn("size-2 rounded-full", now.open ? "bg-whatsapp" : "bg-muted-foreground")} />
      {now.open
        ? `Aberto agora${today && !short ? ` · até ${formatHour(today.close)}` : ""}`
        : today?.closed
          ? "Fechado hoje"
          : `Fechado agora${today && !short ? ` · abre às ${formatHour(today.open)}` : ""}`}
    </span>
  );
}

/** Segunda a domingo, com o dia de hoje em destaque. */
export function OpeningHoursList({ compact = false }: { compact?: boolean }) {
  const now = useNow();
  const order = [1, 2, 3, 4, 5, 6, 0];
  return (
    <ul className={cn("divide-y divide-border", compact && "text-sm")}>
      {order.map((index) => {
        const hours = openingHours[index];
        if (!hours) return null;
        const isToday = now?.weekday === index;
        return (
          <li
            key={hours.day}
            className={cn(
              "flex items-center justify-between gap-4",
              compact ? "py-1.5" : "py-3",
              isToday && "font-semibold text-accent",
            )}
          >
            <span>
              {hours.day}
              {isToday ? <span className="ml-2 text-xs uppercase tracking-wider">hoje</span> : null}
            </span>
            <span className="tabular-nums">
              {hours.closed ? "Fechado" : `${formatHour(hours.open)} às ${formatHour(hours.close)}`}
            </span>
          </li>
        );
      })}
    </ul>
  );
}
