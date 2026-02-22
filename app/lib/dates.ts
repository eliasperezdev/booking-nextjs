import { format, parseISO, addMinutes } from "date-fns";
import { toZonedTime, formatInTimeZone } from "date-fns-tz";
import { es } from "date-fns/locale";
const TIMEZONE = "America/Argentina/Buenos_Aires";

export function buildDateRange(date: string, hour: string) {
  if (!date || !hour) {
    throw new Error("Fecha y hora son requeridos");
  }

  const hourNumber = Number(hour);

  if (isNaN(hourNumber)) {
    throw new Error("Hora inválida");
  }

  const baseDate = new Date(`${date}T00:00:00`);

  const from = new Date(baseDate);
  from.setHours(hourNumber, 0, 0, 0);

  const time = new Date(baseDate);
  time.setHours(hourNumber + 1, 0, 0, 0);

  return {
    from: from.toISOString(),
    time: time.toISOString(),
  };
}

export function formatTime(isoString: string): string {
  if (!isoString) return "--:--";
  return formatInTimeZone(isoString, TIMEZONE, "HH:mm", { locale: es });
}

export function formatDateFriendly(isoString: string): string {
  if (!isoString) return "";
  return formatInTimeZone(isoString, TIMEZONE, "EEEE, d 'de' MMMM", { locale: es });
}
