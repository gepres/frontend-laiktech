import { gql } from '@apollo/client';

export const CREATE_OPERATION = gql`
  mutation CreateOperation($input: OperationInput!) {
    createOperation(input: $input) {
      id
      name
      order
      costs {
        id
        customerTypeId
        companyId
        basePrice
        priceLink
        v300
        v500
        v1T
        v3T
        v5T
        v10T
        v20T
        v30T
      }
    }
  }
`;

export const UPDATE_OPERATION = gql`
  mutation UpdateOperation($id: ID!, $input: OperationInput!) {
    updateOperation(id: $id, input: $input) {
      id
      name
      order
      costs {
        id
        customerTypeId
        companyId
        basePrice
        priceLink
        v300
        v500
        v1T
        v3T
        v5T
        v10T
        v20T
        v30T
      }
    }
  }
`;

export const SAVE_OPERATION_COSTS = gql`
  mutation SaveOperationCosts($costs: [OperationCostInput!]!) {
    saveOperationCosts(costs: $costs) {
      id
      customerTypeId
      companyId
      basePrice
      priceLink
      v300
      v500
      v1T
      v3T
      v5T
      v10T
      v20T
      v30T
    }
  }
`;

export const DELETE_OPERATION = gql`
  mutation DeleteOperation($id: ID!) {
    deleteOperation(id: $id)
  }
`;
