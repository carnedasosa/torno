// Informazioni del locale: unica fonte per header, footer, home e metadata.

export const site = {
  name: "TORNO",
  tagline: "Torno è un listening bar.",
  description:
    "Un bar dove si beve bene e si ascolta meglio. Vinili dall’inizio alla fine, un selector diverso ogni settimana.",
  url: "https://torno-bar.vercel.app",
  address: {
    street: "Via dei Ritorni, 33",
    short: "V. dei Ritorni, 33",
    city: "Lecce",
  },
  repository: "https://github.com/carnedasosa/torno",
  slogan: "E torno da Torno",
  footerLine: "Torno® · Locale inventato, sito dimostrativo",
} as const;

export const hours = {
  daily: { label: "Tutti i giorni", time: "18:00 — 01:00", note: "Drink & selector" },
  weekend: {
    label: "Sabato & domenica",
    shortLabel: "Sab & dom",
    time: "10:30 — 15:00",
    note: "Lato mattina",
  },
  lateNight: {
    label: "Dopo le 22:30",
    // Il grassetto è gestito nel componente per "servizio all’interno".
  },
} as const;

/** Orari in forma calcolabile, per lo stato "aperto ora" (ora italiana). */
export const schedule = {
  timeZone: "Europe/Rome",
  evening: { open: "18:00", close: "01:00" }, // tutti i giorni, chiude dopo mezzanotte
  weekend: { days: [6, 0], open: "10:30", close: "15:00" }, // sabato e domenica
} as const;

export const booking = {
  tavolo: { label: "Tavolo", max: 6 },
  birthday: { label: "Birthday", max: 20, note: "In piedi, senza tavoli · Gettoni drink disponibili" },
  slots: ["18:00", "19:00", "20:00", "21:00", "22:00"],
} as const;

export const nav = [
  { href: "/#locale", label: "Il locale" },
  { href: "/#orari", label: "Orari" },
  { href: "/#come-funziona", label: "Come funziona" },
  { href: "/eventi", label: "Eventi" },
] as const;
