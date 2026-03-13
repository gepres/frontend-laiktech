import { useQuotationStore } from '../../store/useQuotationStore';
import { OperationRow } from './OperationRow';
import { sortVolumeRanges } from '../../utils/volumeUtils';

// Tabla principal con los márgenes por tipo de cliente y rango de volumen
export function OperationsTable() {
  const {
    operationWithConfigs,
    selectedOperationId,
    volumeRanges,
    showOverwrittenOnly,
  } = useQuotationStore();

  // Encuentra la operación seleccionada en el sidebar
  const selectedOwc = operationWithConfigs.find(
    (owc) => owc.operation.id === selectedOperationId
  );

  const sortedRanges = sortVolumeRanges(volumeRanges);

  if (!selectedOwc) {
    return (
      <div className="flex-1 flex items-center justify-center text-gray-400 text-sm">
        Selecciona una operación
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-auto">
      <table className="w-full border-collapse text-sm min-w-max">
        <thead>
          <tr className="bg-gray-50 border-b border-gray-200 sticky top-0 z-10">
            <th className="px-3 py-2.5 text-left text-xs font-semibold text-gray-600 border-r border-gray-200 w-52">
              Tipo de cliente
            </th>
            <th className="px-3 py-2.5 text-left text-xs font-semibold text-gray-600 border-r border-gray-200 w-28">
              Precio base
            </th>
            {/* Columna por cada rango de volumen */}
            {sortedRanges.map((vr) => (
              <th
                key={vr.id}
                className="px-2 py-2.5 text-center text-xs font-semibold text-gray-600 border-r border-gray-200 w-14"
              >
                {vr.label}
              </th>
            ))}
            <th className="px-2 py-2.5 w-10" />
          </tr>
        </thead>
        <tbody>
          {selectedOwc.customerTypeConfigs.map((ctc) => (
            <OperationRow
              key={ctc.customerType.id}
              operationId={selectedOwc.operation.id}
              ctConfig={ctc}
              volumeRanges={sortedRanges}
              showOverwrittenOnly={showOverwrittenOnly}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}
