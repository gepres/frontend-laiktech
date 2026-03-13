import { ChevronRight, Pencil, Plus } from 'lucide-react';
import { VolumeCell } from './VolumeCell';
import { CompanyRow } from './CompanyRow';
import { useQuotationStore } from '../../store/useQuotationStore';
import { buildCellKey } from '../../utils/volumeUtils';
import { isMarginAlert } from '../../utils/marginUtils';
import type { CustomerTypeConfig, VolumeRange } from '../../types';

interface OperationRowProps {
  operationId: number;
  ctConfig: CustomerTypeConfig;
  volumeRanges: VolumeRange[];
  showOverwrittenOnly: boolean;
}

// Fila principal de tipo de cliente, expandible para ver empresas
export function OperationRow({ operationId, ctConfig, volumeRanges, showOverwrittenOnly }: OperationRowProps) {
  const {
    editedCells,
    setCellValue,
    openCostModal,
    openCreateCompanyModal,
    expandedRows,
    toggleExpandedRow,
  } = useQuotationStore();

  const { customerType, configs, companyConfigs } = ctConfig;
  const isExpanded = expandedRows.has(customerType.id);
  const hasCompanies = companyConfigs.length > 0;

  // Valor actual: editado localmente o del backend (companyId=null → nivel tipo)
  const getCellValue = (volumeRangeId: number): number => {
    const key = buildCellKey(operationId, customerType.id, null, volumeRangeId);
    if (key in editedCells) return editedCells[key];
    const cfg = configs.find((c) => c.volumeRange.id === volumeRangeId);
    return cfg?.margin ?? 0;
  };

  const isEdited = (volumeRangeId: number): boolean => {
    const key = buildCellKey(operationId, customerType.id, null, volumeRangeId);
    return key in editedCells;
  };

  const hasAlert = (volumeRangeId: number): boolean => {
    const cfg = configs.find((c) => c.volumeRange.id === volumeRangeId);
    return (cfg?.hasAlert ?? false) || isMarginAlert(getCellValue(volumeRangeId));
  };

  const handleCellChange = (volumeRangeId: number, margin: number) => {
    setCellValue(operationId, customerType.id, null, volumeRangeId, margin);
  };

  // Fila visible en modo "solo sobre-escritos": si tiene alguna celda editada
  const rowHasOverwritten = volumeRanges.some((vr) => isEdited(vr.id));
  if (showOverwrittenOnly && !rowHasOverwritten) return null;

  return (
    <>
      {/* Fila del tipo de cliente */}
      <tr className="border-b border-gray-100 hover:bg-gray-50/60 transition-colors">
        {/* Nombre + contador de clientes + botón expandir */}
        <td className="px-3 py-2.5 border-r border-gray-100">
          <div className="flex items-center gap-2">
            <button
              onClick={() => hasCompanies && toggleExpandedRow(customerType.id)}
              className={`w-4 h-4 flex items-center justify-center transition-transform text-gray-400 ${
                hasCompanies ? 'hover:text-gray-600 cursor-pointer' : 'opacity-30 cursor-default'
              }`}
              title={hasCompanies ? (isExpanded ? 'Colapsar' : 'Expandir empresas') : undefined}
            >
              <ChevronRight
                size={14}
                className={`transition-transform duration-150 ${isExpanded ? 'rotate-90' : ''}`}
              />
            </button>
            <div>
              <p className="text-xs font-semibold text-gray-800">{customerType.name}</p>
              <p className="text-xs text-gray-400">{customerType.clientCount} clientes</p>
            </div>
          </div>
        </td>

        {/* Precio base */}
        <td className="px-3 py-2.5 border-r border-gray-100">
          <span className="text-xs text-gray-700 font-medium">
            {customerType.basePrice}{' '}
            <span className="text-gray-400 font-normal">USD</span>
          </span>
        </td>

        {/* Celdas de margen */}
        {volumeRanges.map((vr) => (
          <VolumeCell
            key={vr.id}
            volumeRange={vr}
            value={getCellValue(vr.id)}
            isEdited={isEdited(vr.id)}
            hasAlert={hasAlert(vr.id)}
            onChange={handleCellChange}
          />
        ))}

        {/* Acciones: editar en modal + agregar empresa */}
        <td className="px-2 py-2.5 text-center">
          <div className="flex items-center justify-center gap-1">
            <button
              onClick={() => openCostModal(operationId, customerType.id, null)}
              className="w-5 h-5 flex items-center justify-center rounded border border-blue-300 text-blue-500 hover:bg-blue-50 transition-colors"
              title="Editar márgenes"
            >
              <Pencil size={10} />
            </button>
            <button
              onClick={() => openCreateCompanyModal(customerType.id)}
              className="w-5 h-5 flex items-center justify-center rounded border border-green-300 text-green-500 hover:bg-green-50 transition-colors"
              title="Agregar empresa"
            >
              <Plus size={10} />
            </button>
          </div>
        </td>
      </tr>

      {/* Sub-filas de empresas (expandibles) */}
      {isExpanded &&
        companyConfigs.map((cc) => (
          <CompanyRow
            key={cc.company.id}
            operationId={operationId}
            customerTypeId={customerType.id}
            companyConfig={cc}
            volumeRanges={volumeRanges}
          />
        ))}
    </>
  );
}
