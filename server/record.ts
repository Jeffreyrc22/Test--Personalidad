import { fields, validateField, type Profile } from '../src/validation';
import { questions, scoreAnswers, type Temperament } from '../src/questions';

export const headers = ['evaluacion_id', 'fecha_utc', 'version_test', 'nombre', 'apellido', 'correo', 'fecha_nacimiento', 'cargo', 'empresa',
  ...questions.map((_, index) => `respuesta_${index + 1}`), 'desempate',
  'puntos_colerico', 'puntos_sanguineo', 'puntos_melancolico', 'puntos_flematico',
  'porcentaje_colerico', 'porcentaje_sanguineo', 'porcentaje_melancolico', 'porcentaje_flematico', 'dominante', 'complementarios'];

export function buildRecord(input: unknown, now = new Date()) {
  if (!input || typeof input !== 'object') throw new Error('Datos inválidos.');
  const data = input as Record<string, unknown>;
  if (typeof data.id !== 'string' || !/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(data.id)) throw new Error('Identificador inválido.');
  if (!data.participant || typeof data.participant !== 'object') throw new Error('Participante inválido.');
  const rawProfile = data.participant as Record<string, unknown>;
  const profile = {} as Profile;
  for (const { name } of fields) {
    if (typeof rawProfile[name] !== 'string' || validateField(name, rawProfile[name])) throw new Error('Revisa los datos del participante.');
    profile[name] = rawProfile[name].trim();
  }
  if (!Array.isArray(data.answers)) throw new Error('Respuestas inválidas.');
  const result = scoreAnswers(data.answers, data.tieChoice as Temperament | undefined);
  if (!result.dominant) throw new Error('Completa el desempate.');
  const scores = ['colerico', 'sanguineo', 'melancolico', 'flematico'].map(key => result.scores[key as Temperament]);
  return [data.id, now.toISOString(), '1.0', ...fields.map(field => profile[field.name]),
    ...data.answers.map((answer: number) => answer + 1), data.tieChoice ?? '', ...scores, ...scores.map(score => score / 16), result.dominant, result.secondary.join(', ')];
}
