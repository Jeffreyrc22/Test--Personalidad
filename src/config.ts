import type { Profile } from './validation';
import logoUrl from '../assets/logo-38grados.png';
export const accessConfig = {
  title: 'Descubre tu perfil de personalidad',
  description: 'Completa tus datos para comenzar el test de personalidad de 38 Grados y descubrir más sobre tu perfil.',
  logoUrl,
};

// Connect the existing test here when its source becomes available. The adapter
// must preserve the profile using its existing mechanism and open question one.
// No personal data is persisted or sent by this preview.
export type StartTest = (profile: Profile) => Promise<void>;
export const startTest: StartTest | null = null;
