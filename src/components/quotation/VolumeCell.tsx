import { useState, useRef, useEffect } from 'react';
import { AlertTriangle } from 'lucide-react';
import { isMarginAlert, getAlertMessage } from '../../utils/marginUtils';
import type { VolumeRange } from '../../types';

interface VolumeCellProps {
  volumeRange: VolumeRange;
  value: number;           // Valor actual (real o editado)
  isEdited: boolean;       // Resaltar si fue editado localmente
  hasAlert: boolean;       // Alerta del backend o del valor editado
  onChange: (volumeRangeId: number, margin: number) => void;
}

// Celda editable de margen para un rango de volumen
export function VolumeCell({ volumeRange, value, isEdited, hasAlert, onChange }: VolumeCellProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [inputValue, setInputValue] = useState(String(value));
  const [showTooltip, setShowTooltip] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  // Sincroniza el input cuando cambia el valor externo
  useEffect(() => { setInputValue(String(value)); }, [value]);

  // Enfoca el input al activar edición
  useEffect(() => {
    if (isEditing) {
      inputRef.current?.focus();
      inputRef.current?.select();
    }
  }, [isEditing]);

  const commit = () => {
    const parsed = parseFloat(inputValue);
    if (!isNaN(parsed) && parsed >= 0) {
      onChange(volumeRange.id, parsed);
    } else {
      setInputValue(String(value));
    }
    setIsEditing(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') commit();
    if (e.key === 'Escape') { setInputValue(String(value)); setIsEditing(false); }
  };

  // Modo edición con input numérico
  if (isEditing) {
    return (
      <td className="px-1 py-0 text-center border-r border-gray-100">
        <input
          ref={inputRef}
          type="number"
          min={0}
          step={0.5}
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onBlur={commit}
          onKeyDown={handleKeyDown}
          className="w-14 text-center text-xs border border-blue-400 rounded px-1 py-0.5 focus:outline-none focus:ring-1 focus:ring-blue-500"
        />
      </td>
    );
  }

  const showAlert = hasAlert || isMarginAlert(value);

  return (
    <td
      className={`px-2 py-2 text-center border-r border-gray-100 cursor-pointer relative select-none ${
        isEdited ? 'bg-yellow-50' : ''
      }`}
      onDoubleClick={() => setIsEditing(true)}
      onMouseEnter={() => showAlert && setShowTooltip(true)}
      onMouseLeave={() => setShowTooltip(false)}
    >
      <span className={`text-xs font-medium inline-flex items-center gap-0.5 ${showAlert ? 'text-orange-500' : 'text-gray-700'}`}>
        {showAlert && <AlertTriangle size={10} />}
        {value} %
      </span>

      {/* Tooltip de alerta */}
      {showAlert && showTooltip && (
        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1 z-20 whitespace-nowrap bg-orange-500 text-white text-xs rounded px-2 py-1 shadow-lg pointer-events-none">
          {getAlertMessage()}
          <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-orange-500" />
        </div>
      )}
    </td>
  );
}
