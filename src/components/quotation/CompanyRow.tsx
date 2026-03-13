import { Pencil } from 'lucide-react';
import { VolumeCell } from './VolumeCell';
import { useQuotationStore } from '../../store/useQuotationStore';
import { buildCellKey } from '../../utils/volumeUtils';
import { isMarginAlert } from '../../utils/marginUtils';
import type { CompanyConfig, VolumeRange } from '../../types';

// Paleta de colores para el indicador de empresa
const COLOR_MAP: Record<string, string> = {
  red: '#ef4444',
  blue: '#3b82f6',
  green: '#22c55e',
  orange: '#f97316',
  purple: '#a855f7',
  yellow: '#eab308',
};

interface CompanyRowProps {
  operationId: number;
  customerTypeId: number;   // pasado desde OperationRow para evitar leerlo del objeto Company
  companyConfig: CompanyConfig;
  volumeRanges: VolumeRange[];
}

// Sub-fila expandible que muestra los márgenes de una empresa específica
export function CompanyRow({ operationId, customerTypeId, companyConfig, volumeRanges }: CompanyRowProps) {
  const { editedCells, setCellValue, openCostModal, openEditCompanyModal } = useQuotationStore();
  const { company, configs } = companyConfig;

  // Valor actual: editado localmente o del backend
  const getCellValue = (volumeRangeId: number): number => {
    const key = buildCellKey(operationId, customerTypeId, company.id, volumeRangeId);
    if (key in editedCells) return editedCells[key];
    const cfg = configs.find((c) => c.volumeRange.id === volumeRangeId);
    return cfg?.margin ?? 0;
  };

  const isEdited = (volumeRangeId: number): boolean => {
    const key = buildCellKey(operationId, customerTypeId, company.id, volumeRangeId);
    return key in editedCells;
  };

  const hasAlert = (volumeRangeId: number): boolean => {
    const cfg = configs.find((c) => c.volumeRange.id === volumeRangeId);
    return (cfg?.hasAlert ?? false) || isMarginAlert(getCellValue(volumeRangeId));
  };

  const handleChange = (volumeRangeId: number, margin: number) => {
    setCellValue(operationId, customerTypeId, company.id, volumeRangeId, margin);
  };

  const dotColor = company.classColor ? COLOR_MAP[company.classColor] ?? company.classColor : '#9ca3af';

  return (
    <tr className="border-b border-gray-50 bg-blue-50/20 hover:bg-blue-50/40 transition-colors">
      {/* Nombre de empresa con sangría e indicador de color */}
      <td className="pl-9 pr-3 py-2 border-r border-gray-100">
        <div className="flex items-center gap-2">
          <span
            className="w-2.5 h-2.5 rounded-full shrink-0"
            style={{ backgroundColor: dotColor }}
          />
          <span className="text-xs font-medium text-gray-700">{company.name}</span>
        </div>
      </td>

      {/* Precio base vacío (se hereda del tipo) */}
      <td className="px-3 py-2 border-r border-gray-100">
        <span className="text-xs text-gray-300 italic">heredado</span>
      </td>

      {/* Celdas de margen por rango de volumen */}
      {volumeRanges.map((vr) => (
        <VolumeCell
          key={vr.id}
          volumeRange={vr}
          value={getCellValue(vr.id)}
          isEdited={isEdited(vr.id)}
          hasAlert={hasAlert(vr.id)}
          onChange={handleChange}
        />
      ))}

      {/* Botones de acción */}
      <td className="px-2 py-2 text-center">
        <div className="flex items-center justify-center gap-1">
          {/* Editar márgenes en modal */}
          <button
            onClick={() => openCostModal(operationId, customerTypeId, company.id)}
            className="w-5 h-5 flex items-center justify-center rounded border border-blue-300 text-blue-400 hover:bg-blue-100 transition-colors"
            title="Editar márgenes"
          >
            <Pencil size={10} />
          </button>
          {/* Editar datos de la empresa */}
          <button
            onClick={() => openEditCompanyModal(company, customerTypeId)}
            className="w-5 h-5 flex items-center justify-center rounded border border-gray-300 text-gray-400 hover:bg-gray-100 transition-colors"
            title="Editar empresa"
          >
            <Pencil size={10} />
          </button>
        </div>
      </td>
    </tr>
  );
}
