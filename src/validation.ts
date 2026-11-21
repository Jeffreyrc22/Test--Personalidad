export type FieldName = 'firstName' | 'lastName' | 'email' | 'birthDate' | 'jobTitle' | 'company';
export type Profile = Record<FieldName, string>;
export const fields: { name: FieldName; label: string; placeholder: string; autocomplete: string; type?: string }[] = [
  { name: 'firstName', label: 'Nombre', placeholder: 'Tu nombre', autocomplete: 'given-name' },
  { name: 'lastName', label: 'Apellido', placeholder: 'Tu apellido', autocomplete: 'family-name' },
  { name: 'email', label: 'Correo corporativo', placeholder: 'nombre@empresa.com', type: 'email', autocomplete: 'email' },
  { name: 'birthDate', label: 'Fecha de nacimiento', placeholder: '', type: 'date', autocomplete: 'bday' },
  { name: 'jobTitle', label: 'Cargo', placeholder: 'Tu cargo', autocomplete: 'organization-title' },
  { name: 'company', label: 'Empresa', placeholder: 'Tu empresa', autocomplete: 'organization' },
];

export function localDateString(date = new Date()) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

export function validateField(name: FieldName, rawValue: string, today = localDateString()) {
  const value = rawValue.trim();
  if (!value) return 'Completa este campo.';
  if (value.length > 150) return 'Usa un máximo de 150 caracteres.';
  if (name === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return 'Ingresa un correo válido, como nombre@empresa.com.';
  if (name === 'birthDate') {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value) || value.startsWith('0000')) return 'Ingresa una fecha de nacimiento válida.';
    const date = new Date(`${value}T00:00:00Z`);
    if (Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== value) return 'Ingresa una fecha de nacimiento válida.';
    if (value > today) return 'La fecha de nacimiento no puede estar en el futuro.';
  }
  return '';
}
