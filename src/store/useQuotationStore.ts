import { create } from 'zustand';
import type {
  Plant,
  Operation,
  OperationWithConfigs,
  VolumeRange,
  EditedCells,
  CostModalState,
  CompanyModalState,
  Company,
} from '../types';
import { buildCellKey } from '../utils/volumeUtils';

interface QuotationState {
  // --- Datos ---
  plants: Plant[];
  selectedPlantId: number | null;
  operations: Operation[];
  operationWithConfigs: OperationWithConfigs[];
  selectedOperationId: number | null;
  volumeRanges: VolumeRange[];

  // --- UI ---
  editedCells: EditedCells;
  showOverwrittenOnly: boolean;
  expandedRows: Set<number>;   // customerTypeIds expandidos
  costModal: CostModalState;
  companyModal: CompanyModalState;
  isSaving: boolean;

  // --- Acciones de plantas ---
  setPlants: (plants: Plant[]) => void;
  setSelectedPlantId: (id: number) => void;

  // --- Acciones de operaciones ---
  setOperations: (ops: Operation[]) => void;
  setSelectedOperationId: (id: number) => void;
  setOperationWithConfigs: (data: OperationWithConfigs[]) => void;

  // --- Acciones de rangos ---
  setVolumeRanges: (ranges: VolumeRange[]) => void;

  // --- Acciones de edición de celdas ---
  setCellValue: (
    operationId: number,
    customerTypeId: number,
    companyId: number | null | undefined,
    volumeRangeId: number,
    margin: number
  ) => void;
  resetEditedCells: () => void;

  // --- Acciones de UI ---
  setShowOverwrittenOnly: (value: boolean) => void;
  toggleExpandedRow: (customerTypeId: number) => void;

  // Modal de edición de costos en bloque
  openCostModal: (operationId: number, customerTypeId: number, companyId?: number | null) => void;
  closeCostModal: () => void;

  // Modal de empresa (crear / editar)
  openCreateCompanyModal: (customerTypeId: number) => void;
  openEditCompanyModal: (company: Company, customerTypeId: number) => void;
  closeCompanyModal: () => void;

  setIsSaving: (value: boolean) => void;
}

export const useQuotationStore = create<QuotationState>((set) => ({
  plants: [],
  selectedPlantId: null,
  operations: [],
  operationWithConfigs: [],
  selectedOperationId: null,
  volumeRanges: [],
  editedCells: {},
  showOverwrittenOnly: false,
  expandedRows: new Set(),
  costModal: { open: false },
  companyModal: { open: false, mode: 'create' },
  isSaving: false,

  setPlants: (plants) => set({ plants }),

  // Al cambiar planta se limpian ediciones y se colapsan filas
  setSelectedPlantId: (id) => set({ selectedPlantId: id, editedCells: {}, expandedRows: new Set() }),

  setOperations: (operations) => set({ operations }),

  // Al cambiar operación se limpian las ediciones pendientes
  setSelectedOperationId: (id) => set({ selectedOperationId: id, editedCells: {} }),

  setOperationWithConfigs: (data) => set({ operationWithConfigs: data }),

  setVolumeRanges: (ranges) => set({ volumeRanges: ranges }),

  // Guarda el valor editado con clave "opId-ctId-compId-vrId"
  setCellValue: (operationId, customerTypeId, companyId, volumeRangeId, margin) => {
    const key = buildCellKey(operationId, customerTypeId, companyId, volumeRangeId);
    set((state) => ({
      editedCells: { ...state.editedCells, [key]: margin },
    }));
  },

  resetEditedCells: () => set({ editedCells: {} }),

  setShowOverwrittenOnly: (value) => set({ showOverwrittenOnly: value }),

  // Expande o colapsa las empresas de un tipo de cliente
  toggleExpandedRow: (customerTypeId) =>
    set((state) => {
      const next = new Set(state.expandedRows);
      if (next.has(customerTypeId)) {
        next.delete(customerTypeId);
      } else {
        next.add(customerTypeId);
      }
      return { expandedRows: next };
    }),

  openCostModal: (operationId, customerTypeId, companyId) =>
    set({ costModal: { open: true, operationId, customerTypeId, companyId: companyId ?? null } }),

  closeCostModal: () => set({ costModal: { open: false } }),

  openCreateCompanyModal: (customerTypeId) =>
    set({ companyModal: { open: true, mode: 'create', customerTypeId } }),

  openEditCompanyModal: (company, customerTypeId) =>
    set({ companyModal: { open: true, mode: 'edit', company, customerTypeId } }),

  closeCompanyModal: () => set({ companyModal: { open: false, mode: 'create' } }),

  setIsSaving: (value) => set({ isSaving: value }),
}));
