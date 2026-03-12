import type { VolumeColumn, VolumeKey } from '../types';

export const VOLUME_COLUMNS: VolumeColumn[] = [
  { key: 'v300', label: '300' },
  { key: 'v500', label: '500' },
  { key: 'v1T', label: '1T' },
  { key: 'v3T', label: '3T' },
  { key: 'v5T', label: '5T' },
  { key: 'v10T', label: '10T' },
  { key: 'v20T', label: '20T' },
  { key: 'v30T', label: '30T' },
];

export const VOLUME_KEYS: VolumeKey[] = VOLUME_COLUMNS.map((c) => c.key);

export function buildCellKey(operationId: string, customerTypeId: string, companyId?: string | null): string {
  return `${operationId}-${customerTypeId}-${companyId ?? ''}`;
}

export function formatMargin(value: number): string {
  return `${value} %`;
}
