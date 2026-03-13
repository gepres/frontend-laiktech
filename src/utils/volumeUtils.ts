import type { VolumeRange } from '../types';

// Genera la clave única para una celda editada
// companyId=0 significa nivel tipo de cliente (sin empresa)
export function buildCellKey(
  operationId: number,
  customerTypeId: number,
  companyId: number | null | undefined,
  volumeRangeId: number
): string {
  return `${operationId}-${customerTypeId}-${companyId ?? 0}-${volumeRangeId}`;
}

// Parsea la clave de celda a sus componentes
export function parseCellKey(key: string): {
  operationId: number;
  customerTypeId: number;
  companyId: number | null;
  volumeRangeId: number;
} {
  const [operationId, customerTypeId, companyIdRaw, volumeRangeId] = key.split('-').map(Number);
  return {
    operationId,
    customerTypeId,
    companyId: companyIdRaw === 0 ? null : companyIdRaw,
    volumeRangeId,
  };
}

// Ordena los rangos de volumen por sortOrder
export function sortVolumeRanges(ranges: VolumeRange[]): VolumeRange[] {
  return [...ranges].sort((a, b) => a.sortOrder - b.sortOrder);
}
