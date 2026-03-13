import { useState, useEffect } from 'react';
import { useMutation } from '@apollo/client/react';
import { useQuotationStore } from '../store/useQuotationStore';
import { CREATE_COMPANY, UPDATE_COMPANY, DELETE_COMPANY } from '../graphql/mutations';
import { GET_OPERATION_CONFIGS_BY_PLANT } from '../graphql/queries';

interface CompanyFormData {
  name: string;
  classColor: string;
  priceLink: string;
}

// Hook para crear, editar y eliminar empresas
export function useCompanyForm() {
  const { companyModal, closeCompanyModal, selectedPlantId } = useQuotationStore();

  const [formData, setFormData] = useState<CompanyFormData>({
    name: '',
    classColor: '',
    priceLink: 'Por estructura',
  });
  const [errors, setErrors] = useState<Partial<CompanyFormData>>({});

  // Refetch para actualizar la tabla al guardar
  const refetchQueries = [
    { query: GET_OPERATION_CONFIGS_BY_PLANT, variables: { plantId: selectedPlantId } },
  ];

  const [createCompany, { loading: creating }] = useMutation(CREATE_COMPANY, { refetchQueries });
  const [updateCompany, { loading: updating }] = useMutation(UPDATE_COMPANY, { refetchQueries });
  const [deleteCompany, { loading: deleting }] = useMutation(DELETE_COMPANY, { refetchQueries });

  // Precarga datos al abrir en modo edición
  useEffect(() => {
    if (!companyModal.open) return;
    if (companyModal.mode === 'edit' && companyModal.company) {
      setFormData({
        name: companyModal.company.name,
        classColor: companyModal.company.classColor ?? '',
        priceLink: companyModal.company.priceLink ?? 'Por estructura',
      });
    } else {
      setFormData({ name: '', classColor: '', priceLink: 'Por estructura' });
    }
    setErrors({});
  }, [companyModal]);

  const handleChange = (field: keyof CompanyFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const validate = (): boolean => {
    const newErrors: Partial<CompanyFormData> = {};
    if (!formData.name.trim()) newErrors.name = 'El nombre es requerido';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const submit = async () => {
    if (!validate() || !companyModal.customerTypeId) return;

    const input = {
      name: formData.name.trim(),
      classColor: formData.classColor || null,
      priceLink: formData.priceLink || null,
    };

    if (companyModal.mode === 'create') {
      await createCompany({
        variables: { input: { ...input, customerTypeId: companyModal.customerTypeId } },
      });
    } else if (companyModal.company) {
      await updateCompany({ variables: { id: companyModal.company.id, input } });
    }

    closeCompanyModal();
  };

  const remove = async () => {
    if (!companyModal.company) return;
    await deleteCompany({ variables: { id: companyModal.company.id } });
    closeCompanyModal();
  };

  return {
    formData,
    errors,
    isLoading: creating || updating,
    isDeleting: deleting,
    isEditMode: companyModal.mode === 'edit',
    handleChange,
    submit,
    remove,
  };
}
