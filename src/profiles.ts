import type { Temperament } from './questions';
export const profiles: Record<Temperament, { name: string; element: string; title: string; description: string; motor: string; decision: string; contribution: string; improvement: string; color: string }> = {
  colerico: {
    name: 'Colérico', element: 'Fuego', title: 'Liderazgo orientado a resultados', color: '#d88b00',
    description: 'Tu estilo profesional se caracteriza por la iniciativa, la determinación y el enfoque en metas.',
    motor: 'Te impulsan los retos, la eficiencia y ver avances tangibles; no dudas en tomar el control cuando un proyecto se estanca.',
    decision: 'Eres directo, pragmático y ágil; evalúas lo esencial y actúas rápido sin darle demasiadas vueltas.',
    contribution: 'Marcas el rumbo, impulsas la ejecución y mantienes el ritmo alto para cumplir objetivos exigentes.',
    improvement: 'Bajo presión puedes mostrarte impaciente, excesivamente frontal al dar retroalimentación o poco tolerante con ritmos más pausados.',
  },
  sanguineo: {
    name: 'Sanguíneo', element: 'Aire', title: 'Liderazgo inspirador y relacional', color: '#d50057',
    description: 'Tu estilo profesional se caracteriza por el entusiasmo, la cercanía y la facilidad para conectar.',
    motor: 'Te motivan los entornos dinámicos, el trabajo colaborativo, las ideas nuevas y el reconocimiento social.',
    decision: 'Confías en tu intuición, te adaptas rápido a los cambios y buscas soluciones creativas sobre la marcha.',
    contribution: 'Generas buen clima laboral, motivas a tus compañeros, comunicas con carisma y destrabas tensiones con optimismo.',
    improvement: 'Puedes dispersarte entre varias iniciativas a la vez, descuidar detalles operativos o subestimar los tiempos de entrega.',
  },
  flematico: {
    name: 'Flemático', element: 'Agua', title: 'Liderazgo conciliador y estable', color: '#008e80',
    description: 'Tu estilo profesional se caracteriza por la calma, la empatía y la búsqueda de armonía.',
    motor: 'Te mueven la estabilidad, las relaciones respetuosas y trabajar en un ambiente predecible y sin fricciones.',
    decision: 'Eres prudente, escuchas todas las posturas antes de opinar y buscas acuerdos que funcionen para todo el equipo.',
    contribution: 'Eres el punto de equilibrio en momentos de crisis, escuchas con paciencia y sostienes los procesos con constancia.',
    improvement: 'Puedes postergar conversaciones difíciles, evitar confrontaciones necesarias o ceder demasiado para no generar conflicto.',
  },
  melancolico: {
    name: 'Melancólico', element: 'Tierra', title: 'Liderazgo analítico y estructurado', color: '#9638ed',
    description: 'Tu estilo profesional se caracteriza por el rigor, la planificación y la orientación a la calidad.',
    motor: 'Te impulsan los estándares altos, el orden, los datos concretos y hacer las cosas bien desde el principio.',
    decision: 'Analizas riesgos, métricas y antecedentes antes de actuar; prefieres la precisión sobre la improvisación.',
    contribution: 'Aportas estructura, detectas fallas antes de que ocurran y aseguras que los entregables sean impecables.',
    improvement: 'Puedes caer en el sobreanálisis, ser demasiado exigente contigo o con los demás, o resistirte a cambios imprevistos.',
  },
};
export const tieOptions: Record<Temperament, string> = {
  colerico: 'Tomo el mando de inmediato y reasigno prioridades para llegar a la meta.',
  sanguineo: 'Reúno al equipo, levanto el ánimo y buscamos una salida creativa juntos.',
  flematico: 'Mantengo la calma, organizo los pasos pendientes y evito que cunda el pánico.',
  melancolico: 'Reviso exactamente dónde falló el proceso para corregirlo con precisión.',
};
