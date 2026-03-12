import { create } from 'zustand';
import type { Plant, Operation, CustomerType, Company, EditedCells, VolumeKey } from '../types';
import { buildCellKey } from '../utils/volumeUtils';

interface ModalState {
  open: boolean;
  mode: 'create' | 'edit';
  operationId?: string;
}

interface QuotationState {
  // Data
  plants: Plant[];
  selectedPlantId: string | null;
  operations: Operation[];
  selectedOperationId: string | null;
  customerTypes: CustomerType[];
  companies: Company[];

  // UI
  expandedRows: Set<string>;
  editedCells: EditedCells;
  showOverwrittenOnly: boolean;
  operationModal: ModalState;
  isSaving: boolean;

  // Actions - Plants
  setPlants: (plants: Plant[]) => void;
  setSelectedPlantId: (id: string) => void;

  // Actions - Operations
  setOperations: (operations: Operation[]) => void;
  setSelectedOperationId: (id: string) => void;
  upsertOperation: (operation: Operation) => void;

  // Actions - Customer types & Companies
  setCustomerTypes: (types: CustomerType[]) => void;
  setCompanies: (companies: Company[]) => void;

  // Actions - UI
  toggleExpandedRow: (rowKey: string) => void;
  setShowOverwrittenOnly: (value: boolean) => void;
  setCellValue: (
    operationId: string,
    customerTypeId: string,
    companyId: string | null | undefined,
    volumeKey: VolumeKey,
    value: number
  ) => void;
  resetEditedCells: () => void;
  openCreateModal: () => void;
  openEditModal: (operationId: string) => void;
  closeModal: () => void;
  setIsSaving: (value: boolean) => void;
}

export const useQuotationStore = create<QuotationState>((set) => ({
  plants: [],
  selectedPlantId: null,
  operations: [],
  selectedOperationId: null,
  customerTypes: [],
  companies: [],
  expandedRows: new Set(),
  editedCells: {},
  showOverwrittenOnly: false,
  operationModal: { open: false, mode: 'create' },
  isSaving: false,

  setPlants: (plants) => set({ plants }),
  setSelectedPlantId: (id) => set({ selectedPlantId: id, editedCells: {}, selectedOperationId: null }),

  setOperations: (operations) => set({ operations }),
  setSelectedOperationId: (id) => set({ selectedOperationId: id, editedCells: {} }),
  upsertOperation: (operation) =>
    set((state) => {
      const exists = state.operations.find((o) => o.id === operation.id);
      if (exists) {
        return { operations: state.operations.map((o) => (o.id === operation.id ? operation : o)) };
      }
      return { operations: [...state.operations, operation].sort((a, b) => a.order - b.order) };
    }),

  setCustomerTypes: (types) => set({ customerTypes: types }),
  setCompanies: (companies) => set({ companies }),

  toggleExpandedRow: (rowKey) =>
    set((state) => {
      const next = new Set(state.expandedRows);
      if (next.has(rowKey)) {
        next.delete(rowKey);
      } else {
        next.add(rowKey);
      }
      return { expandedRows: next };
    }),

  setShowOverwrittenOnly: (value) => set({ showOverwrittenOnly: value }),

  setCellValue: (operationId, customerTypeId, companyId, volumeKey, value) =>
    set((state) => {
      const cellKey = buildCellKey(operationId, customerTypeId, companyId);
      return {
        editedCells: {
          ...state.editedCells,
          [cellKey]: {
            ...(state.editedCells[cellKey] ?? {}),
            [volumeKey]: value,
          },
        },
      };
    }),

  resetEditedCells: () => set({ editedCells: {} }),

  openCreateModal: () => set({ operationModal: { open: true, mode: 'create' } }),
  openEditModal: (operationId) =>
    set({ operationModal: { open: true, mode: 'edit', operationId } }),
  closeModal: () => set({ operationModal: { open: false, mode: 'create' } }),
  setIsSaving: (value) => set({ isSaving: value }),
}));
