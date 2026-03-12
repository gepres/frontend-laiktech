import { gql } from '@apollo/client';

export const GET_PLANTS = gql`
  query GetPlants {
    plants {
      id
      name
    }
  }
`;

export const GET_OPERATIONS = gql`
  query GetOperations($plantId: ID!) {
    operations(plantId: $plantId) {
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

export const GET_CUSTOMER_TYPES = gql`
  query GetCustomerTypes {
    customerTypes {
      id
      name
      clientCount
      color
    }
  }
`;

export const GET_COMPANIES = gql`
  query GetCompanies($customerTypeId: ID) {
    companies(customerTypeId: $customerTypeId) {
      id
      name
      customerTypeId
      classColor
      priceLink
    }
  }
`;
