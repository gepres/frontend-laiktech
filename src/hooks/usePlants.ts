import { useEffect } from 'react';
import { useQuery } from '@apollo/client/react';
import { GET_PLANTS } from '../graphql/queries';
import { useQuotationStore } from '../store/useQuotationStore';
import type { Plant } from '../types';

interface Data {
  plants: Plant[];
}

// Carga las plantas y selecciona la primera por defecto
export function usePlants() {
  const { data, loading, error } = useQuery<Data>(GET_PLANTS);
  const { setPlants, setSelectedPlantId, selectedPlantId } = useQuotationStore();

  useEffect(() => {
    if (!data?.plants) return;
    setPlants(data.plants);
    if (!selectedPlantId && data.plants.length > 0) {
      setSelectedPlantId(data.plants[0].id);
    }
  }, [data, selectedPlantId, setPlants, setSelectedPlantId]);

  return { loading, error };
}
