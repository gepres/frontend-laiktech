import { ChevronDown } from 'lucide-react';
import { useQuotationStore } from '../../store/useQuotationStore';

// Selector de planta (sede) en la barra superior
export function PlantSelector() {
  const { plants, selectedPlantId, setSelectedPlantId } = useQuotationStore();

  return (
    <div className="relative">
      <select
        value={selectedPlantId ?? ''}
        onChange={(e) => setSelectedPlantId(Number(e.target.value))}
        className="appearance-none border border-gray-300 rounded px-3 py-1.5 pr-8 text-sm text-gray-700 bg-white cursor-pointer hover:border-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <option value="" disabled>Seleccionar planta...</option>
        {plants.map((p) => (
          <option key={p.id} value={p.id}>
            {p.name} (planta)
          </option>
        ))}
      </select>
      {/* Ícono de flecha */}
      <ChevronDown size={15} className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" />
    </div>
  );
}
