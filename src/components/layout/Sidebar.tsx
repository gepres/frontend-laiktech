import { useQuotationStore } from '../../store/useQuotationStore';

// Panel lateral con la lista de operaciones
export function Sidebar() {
  const { operations, selectedOperationId, setSelectedOperationId } = useQuotationStore();

  return (
    <aside className="w-52 shrink-0 bg-white border-r border-gray-200 flex flex-col">
      <div className="px-4 py-3 border-b border-gray-100">
        <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
          Configuración
        </span>
      </div>
      <nav className="flex-1 overflow-y-auto py-1">
        {operations.map((op, index) => {
          const isSelected = op.id === selectedOperationId;
          return (
            <button
              key={op.id}
              onClick={() => setSelectedOperationId(op.id)}
              className={`w-full flex items-center gap-2 px-3 py-2.5 text-left transition-colors ${
                isSelected
                  ? 'bg-blue-50 text-blue-700 border-r-2 border-blue-600'
                  : 'text-gray-700 hover:bg-gray-50'
              }`}
            >
              <span className={`text-xs w-4 shrink-0 ${isSelected ? 'text-blue-500' : 'text-gray-400'}`}>
                {index + 1}.
              </span>
              <span className="text-sm truncate">{op.name}</span>
            </button>
          );
        })}

        {operations.length === 0 && (
          <p className="px-4 py-6 text-xs text-gray-400 text-center">Cargando operaciones...</p>
        )}
      </nav>
    </aside>
  );
}
