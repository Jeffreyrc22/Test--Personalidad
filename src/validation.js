export const fields = [
  { name: 'firstName', label: 'Nombre', placeholder: 'Tu nombre', autocomplete: 'given-name' },
  { name: 'lastName', label: 'Apellido', placeholder: 'Tu apellido', autocomplete: 'family-name' },
  { name: 'email', label: 'Correo corporativo', placeholder: 'nombre@empresa.com', type: 'email', autocomplete: 'email' },
  { name: 'phone', label: 'Celular / Teléfono', placeholder: '+57 300 123 4567', type: 'tel', autocomplete: 'tel' },
  { name: 'jobTitle', label: 'Cargo', placeholder: 'Tu cargo', autocomplete: 'organization-title' },
  { name: 'company', label: 'Empresa', placeholder: 'Tu empresa', autocomplete: 'organization' },
];

export function validateField(name, rawValue) {
  const value = rawValue.trim();
  if (!value) return 'Completa este campo.';
  if (value.length > 150) return 'Usa un máximo de 150 caracteres.';
  if (name === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return 'Ingresa un correo válido, como nombre@empresa.com.';
  if (name === 'phone' && (!/^\+?[\d\s().-]+$/.test(value) || !/^\d{7,15}$/.test(value.replace(/\D/g, '')))) return 'Ingresa un teléfono válido de 7 a 15 dígitos.';
  return '';
}
