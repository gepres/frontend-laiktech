import { useMutation } from '@apollo/client/react';
import { useQuotationStore } from '../store/useQuotationStore';
import { UPSERT_MANY_OPERATION_CONFIGS } from '../graphql/mutations';
import { GET_OPERATION_CONFIGS_BY_PLANT } from '../graphql/queries';
import { parseCellKey } from '../utils/volumeUtils';
import type { UpsertConfigInput } from '../types';

// Hook para guardar todas las ediciones pendientes en bulk
export function useSaveConfiguration() {
  const {
    selectedPlantId,
    editedCells,
    resetEditedCells,
    setIsSaving,
    isSaving,
  } = useQuotationStore();

  const [upsertMany] = useMutation(UPSERT_MANY_OPERATION_CONFIGS, {
    // Re-obtiene los configs al guardar
    refetchQueries: [
      { query: GET_OPERATION_CONFIGS_BY_PLANT, variables: { plantId: selectedPlantId } },
    ],
  });

  const hasChanges = Object.keys(editedCells).length > 0;

  const save = async () => {
    if (!selectedPlantId || !hasChanges) return;

    setIsSaving(true);
    try {
      // Convierte las celdas editadas al formato del input (incluye companyId)
      const inputs: UpsertConfigInput[] = Object.entries(editedCells).map(([key, margin]) => {
        const { operationId, customerTypeId, companyId, volumeRangeId } = parseCellKey(key);
        return { plantId: selectedPlantId, operationId, customerTypeId, companyId, volumeRangeId, margin };
      });

      await upsertMany({ variables: { inputs } });
      resetEditedCells();
    } finally {
      setIsSaving(false);
    }
  };

  return { save, hasChanges, isSaving };
}
