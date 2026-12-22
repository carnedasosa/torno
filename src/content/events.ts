// Eventi: aggiungere qui i nuovi appuntamenti. Le date non sono fisse ma relative alla
// settimana corrente (`when`), così la demo ha sempre qualcosa in programma e in archivio.

import { cacheLife } from "next/cache";
import type { StaticImageData } from "next/image";
import posterNotteInCortile from "@/assets/images/poster-notte-in-cortile.jpg";
import posterPrimoGiro from "@/assets/images/poster-primo-giro.jpg";

type EventEntry = {
  slug: string;
  title: string;
  /** Giorno della settimana (0 = domenica) e settimane di distanza: 0 = la prossima volta, -1 = l'ultima. */
  when?: { weekday: number; weeks: number };
  /** Etichetta mostrata al posto della data (es. "Sab & dom"). */
  dateLabel?: string;
  time?: string;
  subtitle: string;
  /** Riga breve per l'anteprima in home. */
  teaser: string;
  badge?: { label: string; inverted?: boolean };
  recurring?: boolean;
  poster?: { src: StaticImageData; alt: string };
};

/** Evento con la data calcolata, in formato ISO (YYYY-MM-DD). Assente per i ricorrenti. */
export type BarEvent = Omit<EventEntry, "when"> & { date?: string };

const entries: EventEntry[] = [
  {
    slug: "solo-lati-b",
    title: "Solo lati B — Soul & jazz dal vinile",
    when: { weekday: 3, weeks: 0 },
    time: "21:00",
    subtitle: "Selector: Dora Lentini · Quello che di solito non si ascolta",
    teaser: "Dora Lentini · 21:00",
    badge: { label: "Ingresso libero" },
  },
  {
    slug: "lato-mattina",
    title: "Lato mattina",
    dateLabel: "Sab & dom",
    time: "10:30 - 15:00",
    subtitle: "Ogni weekend · Colazione e vinili",
    teaser: "Ogni weekend",
    badge: { label: "Ogni settimana", inverted: true },
    recurring: true,
  },
  {
    slug: "notte-in-cortile",
    title: "Torno × Notte in cortile",
    when: { weekday: 6, weeks: -4 },
    subtitle: "Il nostro bar in trasferta · Cortile dei Limoni, Lecce",
    teaser: "Archivio",
    poster: { src: posterNotteInCortile, alt: "Poster di Notte in cortile: un vinile a retino su fondo bianco" },
  },
  {
    slug: "primo-giro",
    title: "Primo giro",
    when: { weekday: 4, weeks: -26 },
    time: "19:00",
    subtitle: "Vinili e amici · Via dei Ritorni, 33",
    teaser: "Archivio",
    poster: { src: posterPrimoGiro, alt: "Poster di Primo giro: un braccio di giradischi su alluminio spazzolato" },
  },
];

/** Data ISO dell'evento a partire da oggi (anch'essa in formato ISO). */
export function resolveDate(today: string, { weekday, weeks }: { weekday: number; weeks: number }): string {
  const date = new Date(`${today}T12:00:00Z`);
  const untilNext = (weekday - date.getUTCDay() + 7) % 7;
  date.setUTCDate(date.getUTCDate() + untilNext + weeks * 7);
  return date.toISOString().slice(0, 10);
}

/**
 * Divide gli eventi in prossimi (per data, poi i ricorrenti) e archivio (dal più recente).
 * Il risultato resta in cache qualche ora, poi le date si ricalcolano.
 */
export async function getEventLists(): Promise<{ upcoming: BarEvent[]; past: BarEvent[] }> {
  "use cache";
  cacheLife("hours");

  const today = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Rome" }).format(new Date());
  const events: BarEvent[] = entries.map(({ when, ...event }) => ({
    ...event,
    date: when && resolveDate(today, when),
  }));
  const dated = events.filter((e) => e.date);
  return {
    upcoming: [
      ...dated.filter((e) => e.date! >= today).sort((a, b) => a.date!.localeCompare(b.date!)),
      ...events.filter((e) => e.recurring),
    ],
    past: dated.filter((e) => e.date! < today).sort((a, b) => b.date!.localeCompare(a.date!)),
  };
}

/** "2026-10-24" → "24.10" (o "24.10.2026" con l'anno). */
export function formatDate(iso: string, withYear = false): string {
  const [y, m, d] = iso.split("-");
  return withYear ? `${d}.${m}.${y}` : `${d}.${m}`;
}
