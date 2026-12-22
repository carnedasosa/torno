# TORNO

Sito di un listening bar inventato, a Lecce: vinili, un bancone e un selector diverso ogni settimana.

**[Apri la demo](https://torno-bar.vercel.app)**

![La home: titolo in carattere pixel e parete di vinili](docs/home.jpg)

È un progetto dimostrativo. Il locale, l'indirizzo e gli eventi non esistono, e le prenotazioni sono simulate.

## Che cosa si può provare

- **Le foto a retino.** Entrano come immagini in bianco e nero a punti e si risolvono nella foto a colori.
- **Il cambio pagina.** Una tenda nera si chiude e si riapre, con il logo al centro.
- **Aperto o chiuso.** Lo stato in home segue l'ora italiana, anche dopo mezzanotte e nel weekend.
- **Gli eventi.** In home, passando con il mouse su un evento in archivio, il poster segue il cursore.
- **La prenotazione.** Il modulo controlla i dati sul server. Non invia e non salva nulla.

## Scelte tecniche

- **Animazioni senza librerie.** Solo CSS, IntersectionObserver, canvas e View Transitions API. I dettagli sono in [`MOTION.md`](MOTION.md).
- **Movimento ridotto.** Chi lo chiede al sistema vede subito tutto, senza animazioni.
- **Prenotazioni controllate sul server.** Una Server Action con Zod rifiuta date passate e gruppi troppo grandi, e il modulo conserva quello che avevi scritto.
- **Date calcolate.** Gli eventi sono relativi alla settimana corrente, quindi c'è sempre qualcosa in programma.
- **Contenuti separati dal codice.** Testi, orari ed eventi stanno in `src/content/`, i colori e le misure in `design/torno-tokens.json`.

Next.js 16, React 19, TypeScript, CSS Modules e Zod.

## Avvio

Serve Node.js 22 o più recente.

```bash
npm install
npm run dev
```

Il sito si apre su http://localhost:3000. Per i controlli: `npm run lint` e `npm run build`.

## Immagini e font

Le fotografie e il disegno del logo sono generati con l'intelligenza artificiale (Nano Banana 3, in Google Gemini). Non mostrano luoghi, dischi o persone reali. I poster sono disegnati da codice.

Il font è Redaction 35 e 10, con licenza SIL Open Font License.

## Come è stato fatto

L'ho realizzato con Claude Code come assistente.

Alessio Tesoro, [LinkedIn](https://www.linkedin.com/in/alessio-tesoro-b39ab72b1)
