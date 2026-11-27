import type { Profile } from './validation';
import type { Temperament } from './questions';
export async function saveEvaluation(id: string, participant: Profile, answers: (number | null)[], tieChoice?: Temperament) {
  const response = await fetch('/api/evaluations', {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ id, participant, answers, tieChoice }), signal: AbortSignal.timeout(60000),
  });
  const result = await response.json();
  if (!response.ok || result.saved !== true || result.id !== id) throw new Error('Guardado no confirmado.');
}
