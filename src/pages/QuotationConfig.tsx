import { Check, Loader2 } from 'lucide-react';
import { Sidebar } from '../components/layout/Sidebar';
import { PlantSelector } from '../components/quotation/PlantSelector';
import { OperationsTable } from '../components/quotation/OperationsTable';
import { Toggle } from '../components/ui/Toggle';
import { CostConfigModal } from '../components/operations/CostConfigModal';
import { CompanyFormModal } from '../components/operations/CompanyFormModal';
import { useQuotationStore } from '../store/useQuotationStore';
import { usePlants } from '../hooks/usePlants';
import { useOperations } from '../hooks/useOperations';
import { useSaveConfiguration } from '../hooks/useSaveConfiguration';

// Página principal del módulo de configuración de cotización
export function QuotationConfig() {
  // Inicializa la carga de datos
  const { loading: plantsLoading } = usePlants();
  const { loading: opsLoading } = useOperations();

  const {
    showOverwrittenOnly,
    setShowOverwrittenOnly,
    operations,
    selectedOperationId,
  } = useQuotationStore();

  const { save, hasChanges, isSaving } = useSaveConfiguration();

  const selectedOperation = operations.find((o) => o.id === selectedOperationId);
  const loading = plantsLoading || opsLoading;

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden font-sans">
      <Sidebar />

      <div className="flex-1 flex flex-col min-w-0">
        {/* Barra superior */}
        <header className="bg-white border-b border-gray-200 px-4 py-2.5 flex items-center justify-between gap-4 shrink-0">
          <div className="flex items-center gap-3">
            <PlantSelector />
            {selectedOperation && (
              <span className="text-sm text-gray-400">
                / <span className="text-gray-700 font-medium">{selectedOperation.name}</span>
              </span>
            )}
          </div>

          <div className="flex items-center gap-4">
            {/* Filtro de sobre-escritos */}
            <Toggle
              checked={showOverwrittenOnly}
              onChange={setShowOverwrittenOnly}
              label="Ver solo empresas con datos sobre-escritos"
            />

            {/* Botón de guardado — visible solo con cambios pendientes */}
            {hasChanges && (
              <button
                onClick={save}
                disabled={isSaving}
                className="px-4 py-1.5 text-sm text-white bg-blue-600 rounded hover:bg-blue-700 disabled:opacity-60 transition-colors flex items-center gap-2"
              >
                {isSaving ? (
                  <>
                    <Loader2 size={14} className="animate-spin" />
                    Guardando...
                  </>
                ) : (
                  <>
                    <Check size={14} />
                    Guardar cambios
                  </>
                )}
              </button>
            )}
          </div>
        </header>

        {/* Contenido principal */}
        <main className="flex-1 overflow-hidden flex flex-col">
          {loading ? (
            <div className="flex-1 flex items-center justify-center">
              <div className="flex flex-col items-center gap-3 text-gray-400">
                <Loader2 size={32} className="animate-spin" />
                <span className="text-sm">Cargando configuración...</span>
              </div>
            </div>
          ) : (
            <OperationsTable />
          )}
        </main>
      </div>

      {/* Modal de editar márgenes */}
      <CostConfigModal />
      {/* Modal de crear/editar empresa */}
      <CompanyFormModal />
    </div>
  );
}
