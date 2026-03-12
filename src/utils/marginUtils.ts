import type { OperationCost, VolumeKey } from '../types';

export const MARGIN_ALERT_THRESHOLD = 5;

export function isMarginAlert(value: number): boolean {
  return value <= MARGIN_ALERT_THRESHOLD;
}

export function getAlertMessage(): string {
  return 'El número no puede ser menor a 5%';
}

export function validateMargin(value: number): string | null {
  if (isNaN(value) || value < 0) return 'El valor debe ser un número positivo';
  if (isMarginAlert(value)) return getAlertMessage();
  return null;
}

export function hasAnyAlert(cost: OperationCost): boolean {
  const keys: VolumeKey[] = ['v300', 'v500', 'v1T', 'v3T', 'v5T', 'v10T', 'v20T', 'v30T'];
  return keys.some((k) => isMarginAlert(cost[k]));
}
