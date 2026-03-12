import { useEffect } from 'react';
import { useQuery } from '@apollo/client';
import { GET_PLANTS } from '../graphql/queries';
import { useQuotationStore } from '../store/useQuotationStore';
import type { Plant } from '../types';

interface PlantsData {
  plants: Plant[];
}

export function usePlants() {
  const { data, loading, error } = useQuery<PlantsData>(GET_PLANTS);
  const { setPlants, setSelectedPlantId, selectedPlantId, plants } = useQuotationStore();

  useEffect(() => {
    if (data?.plants) {
      setPlants(data.plants);
      if (!selectedPlantId && data.plants.length > 0) {
        setSelectedPlantId(data.plants[0].id);
      }
    }
  }, [data, selectedPlantId, setPlants, setSelectedPlantId]);

  return { plants, loading, error };
}
