import { useState, useEffect } from 'react';
import { useMutation } from '@apollo/client/react';
import { useQuotationStore } from '../store/useQuotationStore';
import { UPSERT_MANY_OPERATION_CONFIGS } from '../graphql/mutations';
import { GET_OPERATION_CONFIGS_BY_PLANT } from '../graphql/queries';
import type { UpsertConfigInput } from '../types';

// Hook para el modal de edición de costos de una operación/tipo de cliente
export function useCostModal() {
  const { costModal, operationWithConfigs, volumeRanges, selectedPlantId, closeCostModal } =
    useQuotationStore();

  // Márgenes locales del modal (por volumeRangeId)
  const [localMargins, setLocalMargins] = useState<Record<number, number>>({});
  const [errors, setErrors] = useState<Record<number, string>>({});

  const [upsertMany, { loading }] = useMutation(UPSERT_MANY_OPERATION_CONFIGS, {
    refetchQueries: [
      { query: GET_OPERATION_CONFIGS_BY_PLANT, variables: { plantId: selectedPlantId } },
    ],
  });

  // Carga los márgenes actuales al abrir el modal (soporta nivel tipo y nivel empresa)
  useEffect(() => {
    if (!costModal.open || !costModal.operationId || !costModal.customerTypeId) return;

    const owc = operationWithConfigs.find((o) => o.operation.id === costModal.operationId);
    const ctc = owc?.customerTypeConfigs.find(
      (c) => c.customerType.id === costModal.customerTypeId
    );

    const initial: Record<number, number> = {};

    if (ctc) {
      if (costModal.companyId != null) {
        // Nivel empresa: busca los configs de esa empresa
        const compConfig = ctc.companyConfigs.find((cc) => cc.company.id === costModal.companyId);
        compConfig?.configs.forEach((cfg) => { initial[cfg.volumeRange.id] = cfg.margin; });
      } else {
        // Nivel tipo de cliente
        ctc.configs.forEach((cfg) => { initial[cfg.volumeRange.id] = cfg.margin; });
      }
    }

    // Rellena con 0 los rangos sin datos
    volumeRanges.forEach((vr) => { if (!(vr.id in initial)) initial[vr.id] = 0; });

    setLocalMargins(initial);
    setErrors({});
  }, [costModal, operationWithConfigs, volumeRanges]);

  const handleChange = (volumeRangeId: number, value: number) => {
    setLocalMargins((prev) => ({ ...prev, [volumeRangeId]: value }));
    // Limpia el error al editar
    setErrors((prev) => ({ ...prev, [volumeRangeId]: '' }));
  };

  const validate = (): boolean => {
    const newErrors: Record<number, string> = {};
    volumeRanges.forEach((vr) => {
      const val = localMargins[vr.id] ?? 0;
      if (isNaN(val) || val < 0) newErrors[vr.id] = 'Valor inválido';
    });
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const submit = async () => {
    if (!validate() || !selectedPlantId || !costModal.operationId || !costModal.customerTypeId) return;

    // Incluye companyId si es un modal de empresa específica
    const inputs: UpsertConfigInput[] = volumeRanges.map((vr) => ({
      plantId: selectedPlantId,
      operationId: costModal.operationId!,
      customerTypeId: costModal.customerTypeId!,
      companyId: costModal.companyId ?? null,
      volumeRangeId: vr.id,
      margin: localMargins[vr.id] ?? 0,
    }));

    await upsertMany({ variables: { inputs } });
    closeCostModal();
  };

  return { localMargins, errors, loading, handleChange, submit };
}
