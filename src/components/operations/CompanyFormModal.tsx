import { Loader2, Save, Trash2 } from 'lucide-react';
import { Modal } from '../ui/Modal';
import { useQuotationStore } from '../../store/useQuotationStore';
import { useCompanyForm } from '../../hooks/useCompanyForm';

// Opciones de color disponibles para la empresa
const COLOR_OPTIONS = [
  { value: 'red', label: 'Rojo', hex: '#ef4444' },
  { value: 'blue', label: 'Azul', hex: '#3b82f6' },
  { value: 'green', label: 'Verde', hex: '#22c55e' },
  { value: 'orange', label: 'Naranja', hex: '#f97316' },
  { value: 'purple', label: 'Morado', hex: '#a855f7' },
  { value: 'yellow', label: 'Amarillo', hex: '#eab308' },
];

// Opciones de vinculación de precio
const PRICE_LINK_OPTIONS = ['Por estructura', 'No vincular', 'Por contrato', 'Libre'];

// Modal para crear o editar una empresa dentro de un tipo de cliente
export function CompanyFormModal() {
  const { companyModal, closeCompanyModal } = useQuotationStore();
  const { formData, errors, isLoading, isDeleting, isEditMode, handleChange, submit, remove } =
    useCompanyForm();

  return (
    <Modal
      open={companyModal.open}
      onClose={closeCompanyModal}
      title={isEditMode ? 'Editar empresa' : 'Nueva empresa'}
      footer={
        <div className="flex items-center justify-between w-full">
          {/* Botón eliminar solo en modo edición */}
          {isEditMode && (
            <button
              onClick={remove}
              disabled={isDeleting}
              className="flex items-center gap-1.5 px-3 py-2 text-sm text-red-600 bg-red-50 rounded hover:bg-red-100 disabled:opacity-60 transition-colors"
            >
              {isDeleting ? <Loader2 size={14} className="animate-spin" /> : <Trash2 size={14} />}
              Eliminar
            </button>
          )}
          <div className="flex gap-2 ml-auto">
            <button
              onClick={closeCompanyModal}
              className="px-4 py-2 text-sm text-gray-600 bg-gray-100 rounded hover:bg-gray-200 transition-colors"
            >
              Cancelar
            </button>
            <button
              onClick={submit}
              disabled={isLoading}
              className="flex items-center gap-1.5 px-4 py-2 text-sm text-white bg-blue-600 rounded hover:bg-blue-700 disabled:opacity-60 transition-colors"
            >
              {isLoading ? <Loader2 size={14} className="animate-spin" /> : <Save size={14} />}
              {isEditMode ? 'Guardar cambios' : 'Crear empresa'}
            </button>
          </div>
        </div>
      }
    >
      <div className="space-y-4">
        {/* Nombre */}
        <div>
          <label className="block text-xs font-medium text-gray-700 mb-1">
            Nombre <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={formData.name}
            onChange={(e) => handleChange('name', e.target.value)}
            placeholder="Ej: KROWDY"
            className={`w-full border rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              errors.name ? 'border-red-400' : 'border-gray-300'
            }`}
          />
          {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name}</p>}
        </div>

        {/* Color de clase */}
        <div>
          <label className="block text-xs font-medium text-gray-700 mb-2">
            Clisse x color
          </label>
          <div className="flex flex-wrap gap-2">
            {/* Opción "ninguno" */}
            <button
              onClick={() => handleChange('classColor', '')}
              className={`px-3 py-1 text-xs rounded border transition-colors ${
                !formData.classColor
                  ? 'border-gray-500 bg-gray-100 font-medium'
                  : 'border-gray-200 hover:border-gray-400'
              }`}
            >
              Ninguno
            </button>
            {COLOR_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                onClick={() => handleChange('classColor', opt.value)}
                className={`flex items-center gap-1.5 px-3 py-1 text-xs rounded border transition-colors ${
                  formData.classColor === opt.value
                    ? 'border-gray-500 bg-gray-50 font-medium'
                    : 'border-gray-200 hover:border-gray-400'
                }`}
              >
                <span
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: opt.hex }}
                />
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Vincular precio */}
        <div>
          <label className="block text-xs font-medium text-gray-700 mb-1">
            Vincular precio
          </label>
          <select
            value={formData.priceLink}
            onChange={(e) => handleChange('priceLink', e.target.value)}
            className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {PRICE_LINK_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>{opt}</option>
            ))}
          </select>
        </div>
      </div>
    </Modal>
  );
}
