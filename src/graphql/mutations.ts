import { gql } from '@apollo/client';

// Fragmento reutilizable para campos de empresa
const COMPANY_FIELDS = gql`
  fragment CompanyFields on Company {
    id
    name
    classColor
    priceLink
    customerTypeId
  }
`;

// Crea una nueva empresa dentro de un tipo de cliente
export const CREATE_COMPANY = gql`
  ${COMPANY_FIELDS}
  mutation CreateCompany($input: CreateCompanyInput!) {
    createCompany(input: $input) {
      ...CompanyFields
    }
  }
`;

// Edita los datos de una empresa existente
export const UPDATE_COMPANY = gql`
  ${COMPANY_FIELDS}
  mutation UpdateCompany($id: Int!, $input: UpdateCompanyInput!) {
    updateCompany(id: $id, input: $input) {
      ...CompanyFields
    }
  }
`;

// Elimina una empresa y sus configs asociadas
export const DELETE_COMPANY = gql`
  mutation DeleteCompany($id: Int!) {
    deleteCompany(id: $id)
  }
`;

// Guarda múltiples márgenes en una sola llamada
export const UPSERT_MANY_OPERATION_CONFIGS = gql`
  mutation UpsertManyOperationConfigs($inputs: [UpsertOperationConfigInput!]!) {
    upsertManyOperationConfigs(inputs: $inputs) {
      id
      margin
      hasAlert
      volumeRange {
        id
        label
        sortOrder
      }
      customerType {
        id
      }
      operation {
        id
      }
    }
  }
`;

// Guarda un único margen
export const UPSERT_OPERATION_CONFIG = gql`
  mutation UpsertOperationConfig($input: UpsertOperationConfigInput!) {
    upsertOperationConfig(input: $input) {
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
`;
