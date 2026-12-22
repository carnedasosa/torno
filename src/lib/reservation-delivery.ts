import "server-only";
import type { Reservation } from "./reservation";

/**
 * Inoltra la richiesta di prenotazione al locale.
 *
 * TORNO non esiste: la consegna è simulata e i dati non vengono né inviati né salvati.
 * In un sito vero qui andrebbe la chiamata al gestionale o al servizio email.
 */
// eslint-disable-next-line @typescript-eslint/no-unused-vars -- il parametro documenta che cosa si consegnerebbe
export async function deliverReservation(reservation: Reservation): Promise<void> {
  await new Promise((resolve) => setTimeout(resolve, 400));
}
