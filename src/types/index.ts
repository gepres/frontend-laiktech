// Tipos base del dominio

export interface Plant {
  id: number;
  name: string;
  country: string;
}

export interface Operation {
  id: number;
  name: string;
  order: number;
}

export interface CustomerType {
  id: number;
  name: string;
  clientCount: number;
  basePrice: number;
  companies: Company[];
}

export interface Company {
  id: number;
  name: string;
  classColor?: string | null;
  priceLink?: string | null;
  // customerTypeId se obtiene del contexto padre, no del objeto Company
}

export interface VolumeRange {
  id: number;
  label: string;
  valueKg: number;
  sortOrder: number;
}

export interface OperationConfig {
  id: number;
  margin: number;
  hasAlert: boolean;
  operation: Operation;
  customerType: CustomerType;
  company?: Company | null;
  volumeRange: VolumeRange;
}

// Configs de una empresa para todos los rangos
export interface CompanyConfig {
  company: Company;
  configs: OperationConfig[];
}

// Configs de un tipo de cliente + sus empresas expandibles
export interface CustomerTypeConfig {
  customerType: CustomerType;
  configs: OperationConfig[];
  companyConfigs: CompanyConfig[];
}

// Operación con todos sus configs agrupados
export interface OperationWithConfigs {
  operation: Operation;
  customerTypeConfigs: CustomerTypeConfig[];
}

// Input para guardar un margen (companyId null = nivel tipo de cliente)
export interface UpsertConfigInput {
  plantId: number;
  operationId: number;
  customerTypeId: number;
  companyId?: number | null;
  volumeRangeId: number;
  margin: number;
}

// Celda editada: clave "opId-ctId-compId-vrId" (compId=0 → nivel tipo)
export type EditedCells = Record<string, number>;

// Modal para editar costos en bloque
export interface CostModalState {
  open: boolean;
  operationId?: number;
  customerTypeId?: number;
  companyId?: number | null;
}

// Modal para crear/editar empresa
export interface CompanyModalState {
  open: boolean;
  mode: 'create' | 'edit';
  company?: Company;
  customerTypeId?: number;   // ID del tipo al que pertenece la empresa
}
