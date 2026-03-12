import { useEffect } from 'react';
import { useQuery } from '@apollo/client';
import { GET_OPERATIONS, GET_CUSTOMER_TYPES, GET_COMPANIES } from '../graphql/queries';
import { useQuotationStore } from '../store/useQuotationStore';
import type { Operation, CustomerType, Company } from '../types';

interface OperationsData {
  operations: Operation[];
}

interface CustomerTypesData {
  customerTypes: CustomerType[];
}

interface CompaniesData {
  companies: Company[];
}

export function useOperations() {
  const { selectedPlantId, setOperations, setSelectedOperationId, selectedOperationId, operations, setCustomerTypes, setCompanies } =
    useQuotationStore();

  const { data: opsData, loading: opsLoading, error: opsError, refetch } = useQuery<OperationsData>(
    GET_OPERATIONS,
    { variables: { plantId: selectedPlantId }, skip: !selectedPlantId }
  );

  const { data: ctData } = useQuery<CustomerTypesData>(GET_CUSTOMER_TYPES);
  const { data: compData } = useQuery<CompaniesData>(GET_COMPANIES);

  useEffect(() => {
    if (opsData?.operations) {
      setOperations(opsData.operations);
      if (!selectedOperationId && opsData.operations.length > 0) {
        setSelectedOperationId(opsData.operations[0].id);
      }
    }
  }, [opsData, selectedOperationId, setOperations, setSelectedOperationId]);

  useEffect(() => {
    if (ctData?.customerTypes) setCustomerTypes(ctData.customerTypes);
  }, [ctData, setCustomerTypes]);

  useEffect(() => {
    if (compData?.companies) setCompanies(compData.companies);
  }, [compData, setCompanies]);

  return { operations, loading: opsLoading, error: opsError, refetch };
}
