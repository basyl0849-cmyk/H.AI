export function validatePatientForm(formData) {
  const errors = [];
  if (!formData.fullName?.trim()) errors.push('Full name is required');
  if (!formData.age || Number(formData.age) < 1) errors.push('Age must be a valid positive number');
  if (!formData.gender) errors.push('Gender is required');
  if (formData.height && Number(formData.height) <= 0) errors.push('Height must be greater than zero');
  if (formData.weight && Number(formData.weight) <= 0) errors.push('Weight must be greater than zero');
  return errors;
}

export function validateDrugSearch(query) {
  return query.trim().length >= 2;
}
