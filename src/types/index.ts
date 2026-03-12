export type VolumeKey = 'v300' | 'v500' | 'v1T' | 'v3T' | 'v5T' | 'v10T' | 'v20T' | 'v30T';

export interface VolumeColumn {
  key: VolumeKey;
  label: string;
}

export interface Plant {
  id: string;
  name: string;
}

export interface CustomerType {
  id: string;
  name: string;
  clientCount: number;
  color?: string;
}

export interface Company {
  id: string;
  name: string;
  customerTypeId: string;
  classColor?: string;
  priceLink?: string;
}

export interface OperationCost {
  id: string;
  customerTypeId: string;
  companyId?: string | null;
  basePrice: number;
  priceLink: string;
  v300: number;
  v500: number;
  v1T: number;
  v3T: number;
  v5T: number;
  v10T: number;
  v20T: number;
  v30T: number;
}

export interface Operation {
  id: string;
  name: string;
  order: number;
  costs: OperationCost[];
}

export interface OperationFormData {
  name: string;
  order: number;
  plantId: string;
}

export interface OperationCostFormData {
  operationId: string;
  customerTypeId: string;
  companyId?: string;
  plantId: string;
  basePrice: number;
  priceLink: string;
  v300: number;
  v500: number;
  v1T: number;
  v3T: number;
  v5T: number;
  v10T: number;
  v20T: number;
  v30T: number;
}

export type EditedCells = Record<string, Record<VolumeKey, number>>;
// key: `${costId}` or `${operationId}-${customerTypeId}-${companyId??''}`
