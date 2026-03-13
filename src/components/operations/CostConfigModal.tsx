import { AlertTriangle, Loader2, Save } from 'lucide-react';
import { Modal } from '../ui/Modal';
import { useQuotationStore } from '../../store/useQuotationStore';
import { useCostModal } from '../../hooks/useCostModal';
import { isMarginAlert } from '../../utils/marginUtils';
import { sortVolumeRanges } from '../../utils/volumeUtils';

// Modal para crear/editar los márgenes de una operación por tipo de cliente
export function CostConfigModal() {
  const { costModal, closeCostModal, operationWithConfigs, volumeRanges } = useQuotationStore();
  const { localMargins, errors, loading, handleChange, submit } = useCostModal();

  const sortedRanges = sortVolumeRanges(volumeRanges);

  // Obtiene nombre de la operación, tipo de cliente y empresa seleccionados
  const owc = operationWithConfigs.find((o) => o.operation.id === costModal.operationId);
  const ctc = owc?.customerTypeConfigs.find((c) => c.customerType.id === costModal.customerTypeId);
  const operationName = owc?.operation.name ?? '';
  const customerTypeName = ctc?.customerType.name ?? '';
  const companyName = costModal.companyId != null
    ? ctc?.companyConfigs.find((cc) => cc.company.id === costModal.companyId)?.company.name
    : null;

  // Subtítulo contextual: empresa o tipo de cliente
  const subtitle = companyName ?? customerTypeName;

  return (
    <Modal
      open={costModal.open}
      onClose={closeCostModal}
      title={`Costos — ${operationName}`}
      footer={
        <>
          <button
            onClick={closeCostModal}
            className="px-4 py-2 text-sm text-gray-600 bg-gray-100 rounded hover:bg-gray-200 transition-colors"
          >
            Cancelar
          </button>
          <button
            onClick={submit}
            disabled={loading}
            className="px-4 py-2 text-sm text-white bg-blue-600 rounded hover:bg-blue-700 disabled:opacity-60 transition-colors"
          >
            {loading ? (
              <div className='flex justify-center items-center gap-2'><Loader2 size={14} className="animate-spin" /> Guardando...</div>
            ) : (
              <div className='flex justify-center items-center gap-2'><Save size={14} /> Guardar</div>
            )}
          </button>
        </>
      }
    >
      <div className="space-y-4">
        {/* Subtítulo: empresa o tipo de cliente */}
        {subtitle && (
          <p className="text-sm text-gray-500">
            {companyName ? 'Empresa' : 'Tipo de cliente'}:{' '}
            <span className="font-medium text-gray-700">{subtitle}</span>
          </p>
        )}

        {/* Grid de rangos de volumen */}
        <div className="grid grid-cols-2 gap-3">
          {sortedRanges.map((vr) => {
            const val = localMargins[vr.id] ?? 0;
            const alert = isMarginAlert(val);
            return (
              <div key={vr.id}>
                <label className="block text-xs font-medium text-gray-600 mb-1">
                  {vr.label}
                  {alert && (
                    <AlertTriangle size={11} className="inline ml-1 text-orange-500" />
                  )}
                </label>
                <div className="relative">
                  <input
                    type="number"
                    min={0}
                    step={0.5}
                    value={val}
                    onChange={(e) => handleChange(vr.id, parseFloat(e.target.value))}
                    className={`w-full border rounded px-3 py-1.5 text-sm pr-7 focus:outline-none focus:ring-2 ${
                      alert
                        ? 'border-orange-400 focus:ring-orange-400'
                        : 'border-gray-300 focus:ring-blue-500'
                    }`}
                  />
                  {/* Símbolo de porcentaje */}
                  <span className="absolute right-2 top-1/2 -translate-y-1/2 text-xs text-gray-400">%</span>
                </div>
                {errors[vr.id] && (
                  <p className="mt-0.5 text-xs text-red-500">{errors[vr.id]}</p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </Modal>
  );
}
