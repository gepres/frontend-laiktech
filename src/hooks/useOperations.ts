import { useEffect } from 'react';
import { useQuery, skipToken } from '@apollo/client/react';
import { GET_OPERATIONS, GET_OPERATION_CONFIGS_BY_PLANT, GET_VOLUME_RANGES } from '../graphql/queries';
import { useQuotationStore } from '../store/useQuotationStore';
import type { Operation, OperationWithConfigs, VolumeRange } from '../types';

interface OpsData { operations: Operation[] }
interface ConfigsData { operationConfigsByPlant: OperationWithConfigs[] }
interface VrData { volumeRanges: VolumeRange[] }

// Carga operaciones, configs por planta y rangos de volumen
export function useOperations() {
  const {
    selectedPlantId,
    setOperations,
    setOperationWithConfigs,
    setSelectedOperationId,
    setVolumeRanges,
    selectedOperationId,
  } = useQuotationStore();

  // Operaciones para el sidebar
  const { data: opsData } = useQuery<OpsData>(GET_OPERATIONS);

  // Configs principales — se re-ejecuta al cambiar la planta
  // En Apollo Client v4 se usa skipToken en lugar de la opción skip
  const { data: configsData, loading, error, refetch } = useQuery<ConfigsData>(
    GET_OPERATION_CONFIGS_BY_PLANT,
    selectedPlantId
      ? { variables: { plantId: selectedPlantId } }
      : skipToken
  );

  // Rangos de volumen disponibles
  const { data: vrData } = useQuery<VrData>(GET_VOLUME_RANGES);

  useEffect(() => {
    if (!opsData?.operations) return;
    setOperations(opsData.operations);
    if (!selectedOperationId && opsData.operations.length > 0) {
      setSelectedOperationId(opsData.operations[0].id);
    }
  }, [opsData, selectedOperationId, setOperations, setSelectedOperationId]);

  useEffect(() => {
    if (configsData?.operationConfigsByPlant) {
      setOperationWithConfigs(configsData.operationConfigsByPlant);
    }
  }, [configsData, setOperationWithConfigs]);

  useEffect(() => {
    if (vrData?.volumeRanges) setVolumeRanges(vrData.volumeRanges);
  }, [vrData, setVolumeRanges]);

  return { loading, error, refetch };
}
