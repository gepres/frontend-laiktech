import { gql } from '@apollo/client';

// Obtiene todas las plantas
export const GET_PLANTS = gql`
  query GetPlants {
    plants {
      id
      name
      country
    }
  }
`;

// Obtiene operaciones ordenadas para el sidebar
export const GET_OPERATIONS = gql`
  query GetOperations {
    operations {
      id
      name
      order
    }
  }
`;

// Obtiene los rangos de volumen disponibles
export const GET_VOLUME_RANGES = gql`
  query GetVolumeRanges {
    volumeRanges {
      id
      label
      valueKg
      sortOrder
    }
  }
`;

// Query principal: operaciones con márgenes por planta, incluyendo empresas
export const GET_OPERATION_CONFIGS_BY_PLANT = gql`
  query GetOperationConfigsByPlant($plantId: Int!) {
    operationConfigsByPlant(plantId: $plantId) {
      operation {
        id
        name
        order
      }
      customerTypeConfigs {
        customerType {
          id
          name
          clientCount
          basePrice
          companies {
            id
            name
            classColor
            priceLink
          }
        }
        configs {
          id
          margin
          hasAlert
          volumeRange {
            id
            label
            sortOrder
          }
        }
        companyConfigs {
          company {
            id
            name
            classColor
            priceLink
          }
          configs {
            id
            margin
            hasAlert
            volumeRange {
              id
              label
              sortOrder
            }
          }
        }
      }
    }
  }
`;
