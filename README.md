# Frontend — Configuración de Cotización LaikTech

Módulo de UI para configurar márgenes de operación por tipo de cliente, empresa y rango de volumen. Consume un backend GraphQL en `http://localhost:4000/graphql`.

---

## Stack

| Capa | Tecnología |
|---|---|
| UI | React 19 + TypeScript |
| Estilos | Tailwind CSS v4 |
| Build | Vite 8 |
| Estado global | Zustand 5 |
| API | Apollo Client v4 (GraphQL) |
| Iconos | lucide-react |

---

## Requisitos previos

- Node.js 18+
- Backend corriendo en `http://localhost:4000/graphql`

---

## Instalación y ejecución

```bash
# Instalar dependencias
npm install

# Iniciar en modo desarrollo
npm run dev
```

La app queda disponible en `http://localhost:5173`.

```bash
# Build para producción
npm run build
```

---

## Estructura del proyecto

```
src/
├── components/
│   ├── layout/
│   │   └── Sidebar.tsx          # Lista de operaciones (nav lateral)
│   ├── operations/
│   │   ├── CostConfigModal.tsx  # Modal para editar márgenes en bloque
│   │   └── CompanyFormModal.tsx # Modal crear/editar empresa
│   ├── quotation/
│   │   ├── OperationsTable.tsx  # Tabla principal de configuración
│   │   ├── OperationRow.tsx     # Fila de tipo de cliente (expandible)
│   │   ├── CompanyRow.tsx       # Sub-fila de empresa
│   │   ├── VolumeCell.tsx       # Celda editable de margen
│   │   └── PlantSelector.tsx    # Selector de planta
│   └── ui/
│       ├── Modal.tsx
│       ├── Toggle.tsx
│       └── Badge.tsx
├── graphql/
│   ├── client.ts                # Configuración Apollo Client
│   ├── queries.ts               # GET_PLANTS, GET_OPERATIONS, GET_VOLUME_RANGES,
│   │                            #   GET_OPERATION_CONFIGS_BY_PLANT
│   └── mutations.ts             # UPSERT_MANY_OPERATION_CONFIGS, CREATE_COMPANY,
│                                #   UPDATE_COMPANY, DELETE_COMPANY
├── hooks/
│   ├── usePlants.ts             # Carga plantas y auto-selecciona la primera
│   ├── useOperations.ts         # Carga operaciones, configs y rangos de volumen
│   ├── useSaveConfiguration.ts  # Guarda todas las celdas editadas (bulk)
│   ├── useCostModal.ts          # Lógica del modal de edición de márgenes
│   └── useCompanyForm.ts        # CRUD de empresas
├── pages/
│   └── QuotationConfig.tsx      # Página principal
├── store/
│   └── useQuotationStore.ts     # Estado global con Zustand
├── types/
│   └── index.ts                 # Interfaces TypeScript del dominio
└── utils/
    ├── volumeUtils.ts           # buildCellKey, parseCellKey, sortVolumeRanges
    └── marginUtils.ts           # isMarginAlert (margen ≤ 5%)
```

---

## Funcionalidades

### Tabla de configuración
- Muestra márgenes por **tipo de cliente × rango de volumen** para la operación seleccionada
- **Doble clic** en una celda para editarla inline
- Alerta visual (ícono + fondo rojo) cuando el margen es **≤ 5%**
- Celdas editadas se resaltan en **amarillo** hasta guardar

### Empresas expandibles
- Cada tipo de cliente se expande con el ícono `›` para ver sus empresas
- Las empresas muestran sus propios márgenes, o "heredado" si no tienen uno específico

### Modal de edición en bloque
- El botón **Pencil** abre un modal con los 8 rangos de volumen para editarlos todos a la vez

### Gestión de empresas
- **Agregar empresa** (ícono `+`) a cualquier tipo de cliente
- **Editar** nombre, color identificador y tipo de precio vinculado
- **Eliminar** empresa (elimina también sus configs asociadas en el backend)

### Guardado
- El botón **Guardar cambios** aparece solo cuando hay ediciones pendientes
- Envía todas las celdas modificadas en una sola mutación (`upsertManyOperationConfigs`)
- Al cambiar de planta u operación, los cambios no guardados se descartan

### Filtro
- Toggle **"Ver solo empresas con datos sobre-escritos"** oculta las filas sin ediciones locales

---

## Notas técnicas

- **Apollo Client v4**: usa `skipToken` en lugar de `skip: boolean` para condicionar queries.
- **Zustand**: todo el estado compartido (ediciones, modales, selección) vive en `useQuotationStore`.
- **Clave de celda**: cada celda se identifica con `"opId-ctId-compId-vrId"` (compId=0 para nivel tipo de cliente).
- **hasAlert**: calculado en el resolver del backend (`margin <= 5`), no se almacena en la DB.
