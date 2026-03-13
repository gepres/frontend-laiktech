# Configuración de Cotización — LaikTech

Módulo frontend para configurar márgenes de operación por tipo de cliente, empresa y rango de volumen. Consume un backend GraphQL (Apollo Server + Prisma + SQLite).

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
│   ├── client.ts                # Apollo Client → http://localhost:4000/graphql
│   ├── queries.ts               # GET_PLANTS, GET_OPERATIONS, GET_VOLUME_RANGES,
│   │                            #   GET_OPERATION_CONFIGS_BY_PLANT
│   └── mutations.ts             # UPSERT_MANY_OPERATION_CONFIGS, UPSERT_OPERATION_CONFIG,
│                                #   CREATE_COMPANY, UPDATE_COMPANY, DELETE_COMPANY
├── hooks/
│   ├── usePlants.ts             # Carga plantas y auto-selecciona la primera
│   ├── useOperations.ts         # Carga operaciones, configs por planta y rangos de volumen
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

## Requisitos previos

- Node.js 18+
- El backend corriendo en `http://localhost:4000/graphql`

---

## Instalación y ejecución

### 1. Backend

```bash
cd backend-laikTech

# Instalar dependencias
npm install

# Generar el cliente Prisma y crear la base de datos
npx prisma migrate dev --name init

# Poblar la base de datos con datos iniciales
npx ts-node prisma/seed.ts

# Iniciar en modo desarrollo
npm run dev
```

El servidor queda disponible en `http://localhost:4000/graphql`.

> Si necesitas resetear la base de datos desde cero:
> ```bash
> npx prisma migrate reset --force
> npx ts-node prisma/seed.ts
> ```

### 2. Frontend

```bash
cd frontend-laikTech

# Instalar dependencias
npm install

# Iniciar en modo desarrollo
npm run dev
```

La app queda disponible en `http://localhost:5173`.

---

## Datos iniciales (seed)

El seed crea automáticamente:

| Entidad | Datos |
|---|---|
| Planta | Perú |
| Operaciones | Precio Base, Waste, Costos indirectos, Clientes, Comisiones, Tipos de cambio, Tasa financiera, Logística, Embalaje especial |
| Tipos de cliente | Tipo A (3 clientes), Tipo B (79), Tipo C (36), Sin tipo de cliente (36) |
| Empresas | KROWDY, DEVELOP INC, SONAR INC (todas dentro de Tipo A) |
| Rangos de volumen | 300kg, 500kg, 1T, 3T, 5T, 10T, 20T, 30T |
| Configs de margen | 504 registros (9 ops × 4 tipos × 8 rangos + 9 ops × 3 empresas × 8 rangos) |

---

## Funcionalidades

### Tabla de configuración
- Visualiza márgenes por **tipo de cliente × rango de volumen** para la operación seleccionada en el sidebar
- **Doble clic** en una celda para editarla inline
- Alerta visual (ícono + fondo rojo) cuando el margen es **≤ 5%**
- Celdas editadas se resaltan en **amarillo** hasta guardar

### Empresas expandibles
- Cada tipo de cliente puede expandirse con el ícono `›` para ver sus empresas
- Las empresas muestran sus propios márgenes sobreescritos (o "heredado" si no tienen)

### Modal de edición en bloque
- El botón con ícono **Pencil** abre un modal con los 8 rangos de volumen para editarlos todos a la vez

### Gestión de empresas
- **Agregar empresa** (ícono `+`) a cualquier tipo de cliente
- **Editar** nombre, color identificador y tipo de precio vinculado
- **Eliminar** empresa (elimina también sus configs asociadas)

### Guardado
- El botón **Guardar cambios** aparece solo cuando hay ediciones pendientes
- Guarda todas las celdas modificadas en una sola mutación GraphQL (`upsertManyOperationConfigs`)
- Al cambiar de planta u operación, los cambios no guardados se descartan automáticamente

### Filtro
- Toggle **"Ver solo empresas con datos sobre-escritos"** oculta las filas sin ediciones locales

---

## API GraphQL — resumen

### Queries

```graphql
plants: [Plant!]!
operations: [Operation!]!
volumeRanges: [VolumeRange!]!

# Configuración completa de una planta (query principal)
operationConfigsByPlant(plantId: Int!): [OperationWithConfigs!]!
```

### Mutaciones

```graphql
# Guardar múltiples márgenes a la vez
upsertManyOperationConfigs(inputs: [UpsertOperationConfigInput!]!): [OperationConfig!]!

# CRUD de empresas
createCompany(input: CreateCompanyInput!): Company!
updateCompany(id: Int!, input: UpdateCompanyInput!): Company!
deleteCompany(id: Int!): Boolean!
```

### Modelo de datos simplificado

```
Plant
 └── OperationConfig (plantId)

Operation
 └── OperationConfig (operationId)

CustomerType
 ├── Company[]
 └── OperationConfig (customerTypeId)

Company
 └── OperationConfig (companyId, nullable — null = aplica al tipo completo)

VolumeRange
 └── OperationConfig (volumeRangeId)
```

---

## Notas técnicas

- **Apollo Client v4**: usa `skipToken` en lugar de `skip: boolean` para condicionar queries.
- **Zustand**: todo el estado compartido (ediciones, modales, selección) vive en `useQuotationStore`.
- **Clave de celda**: cada celda se identifica con `"opId-ctId-compId-vrId"` (compId=0 para nivel tipo).
- **hasAlert**: calculado en el resolver del backend (`margin <= 5`), no se almacena en la DB.
- **CORS**: el backend usa `expressMiddleware` de Apollo con el paquete `cors` habilitado para `*`.
