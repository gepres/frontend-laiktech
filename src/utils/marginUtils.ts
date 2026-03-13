// Umbral de alerta para márgenes bajos
export const MARGIN_ALERT_THRESHOLD = 5;

// Retorna true si el margen activa la alerta
export function isMarginAlert(value: number): boolean {
  return value <= MARGIN_ALERT_THRESHOLD;
}

// Mensaje de alerta estándar
export function getAlertMessage(): string {
  return 'El número no puede ser menor a 5%';
}

// Valida un margen y retorna el mensaje de error o null
export function validateMargin(value: number): string | null {
  if (isNaN(value) || value < 0) return 'Debe ser un número positivo';
  if (isMarginAlert(value)) return getAlertMessage();
  return null;
}
