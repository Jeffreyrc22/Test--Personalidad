import type { Profile } from './validation';
import logoUrl from '../assets/logo-38grados.png';
export const accessConfig = {
  title: 'Descubre tu perfil de personalidad',
  description: 'Completa tus datos para comenzar el test de personalidad de 38 Grados y descubrir más sobre tu perfil.',
  logoUrl,
};

// Optional external adapter. null uses the built-in, in-memory questionnaire.
export type StartTest = (profile: Profile) => Promise<void>;
export const startTest: StartTest | null = null;
