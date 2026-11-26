export type Temperament = 'colerico' | 'sanguineo' | 'melancolico' | 'flematico';
export type Question = { topic: string; text: string; options: { text: string; profile: Temperament }[] };
function question(topic: string, text: string, options: [Temperament, string][]): Question {
  return { topic, text, options: options.map(([profile, text]) => ({ profile, text })) };
}
// Text transcribed from the supplied screenshots. Classification is an explicit
// implementation assumption, not a recovered scoring key from the original test.
export const questions: Question[] = [
  question('Gestión de bloqueos en un sprint', 'Durante la implementación técnica de una migración a Google Workspace, un error imprevisto detiene el avance. ¿Cuál es tu reacción espontánea?', [
    ['colerico', 'Tomo el control de inmediato, reasigno tareas urgentes y decido la ruta de solución sin esperar consenso para no perder tiempo.'],
    ['sanguineo', 'Convoco al equipo, mantengo el ánimo arriba, planteo ideas creativas y busco soluciones rápidas a través de una charla en Google Chat.'],
    ['melancolico', 'Aíslo el problema, analizo los registros de auditoría y reviso la documentación técnica antes de tocar cualquier configuración para asegurar cero pérdida.'],
    ['flematico', 'Mantengo la calma, escucho con paciencia a los involucrados, aseguro que nadie entre en pánico y ejecuto los pasos acordados con serenidad.'],
  ]),
  question('Relación con clientes e instituciones', 'Al reunirte con directivos de un colegio o empresa para presentar una propuesta formativa o de nube, tu principal interés es:', [
    ['colerico', 'Ir al grano, demostrar el retorno de inversión, cerrar el acuerdo comercial y definir fechas de entrega firmes.'],
    ['sanguineo', 'Construir empatía inmediata, entusiasmar a los directores con la visión del cambio y generar una relación cálida y cercana.'],
    ['melancolico', 'Explicar el rigor metodológico, la estructura técnica, los estándares de ciberseguridad NIST y los datos duros que validan la solución.'],
    ['flematico', 'Escuchar atentamente sus preocupaciones y temores, transmitir tranquilidad y asegurar un proceso de acompañamiento sin fricción.'],
  ]),
  question('Fase 0 del Lab: ebullición e ideación', 'Cuando el equipo de 38° Lab inicia un nuevo proyecto o startup interna (como PYMER o Edu Report), tú disfrutas más:', [
    ['sanguineo', 'Tirar una lluvia de ideas disruptivas, visualizar las posibilidades futuras y conectar la propuesta con historias humanas inspiradoras.'],
    ['colerico', 'Definir qué objetivo concreto y medible (OKR) debemos alcanzar y fijar el cronograma para lanzar cuanto antes el MVP.'],
    ['melancolico', 'Diseñar la arquitectura funcional, mapear las restricciones de datos, la viabilidad técnica y los riesgos del sistema.'],
    ['flematico', 'Entender el impacto que tendrá en las personas del día a día, asegurando que el equipo trabaje en un ambiente seguro y equilibrado.'],
  ]),
  question('Trabajo en células de innovación', '¿Qué rol asumes naturalmente cuando integras una Célula de Innovación multidisciplinaria?', [
    ['colerico', 'El motor impulsor: empujo al equipo a cumplir los hitos semanales y derribo cualquier obstáculo burocrático que frene la entrega.'],
    ['melancolico', "El guardián del rigor: verifico que los entregables cumplan con la 'Definition of Done' y que no haya inconsistencias o deuda técnica."],
    ['sanguineo', 'El catalizador de energía: fomento la comunicación fluida, presento las soluciones con impacto y evito que el equipo pierda la chispa.'],
    ['flematico', 'El soporte confiable: ejecuto con constancia las tareas asignadas, actúo como mediador cuando surgen roces y garantizo estabilidad operativa.'],
  ]),
  question('Comunicación y retroalimentación', 'Al momento de dar retroalimentación a un compañero o practicante sobre su desempeño:', [
    ['colerico', 'Soy directo, firme y conciso; señalo exactamente lo que debe corregirse de inmediato para alcanzar el objetivo.'],
    ['flematico', 'Soy muy cuidadoso con las palabras; busco no herir sus sentimientos, reconozco su esfuerzo y sugiero mejoras de forma suave.'],
    ['melancolico', 'Preparo ejemplos específicos con datos y hechos concretos, explicando el estándar técnico que se espera cumplir.'],
    ['sanguineo', 'Lo motivo primero resaltando sus virtudes, mantengo un tono optimista y lo animo con entusiasmo a intentar un nuevo enfoque.'],
  ]),
  question('Organización y tareas diarias', 'Frente a tu tablero de tareas (Kanban o Sprints de Jira/Google Tasks):', [
    ['melancolico', 'Tengo todo meticulosamente clasificado, sigo las políticas de tarjetas al pie de la letra y no dejo cabos sueltos.'],
    ['colerico', "Me concentro en mover tarjetas a 'Terminado' lo más rápido posible, priorizando lo urgente y eliminando lo irrelevante."],
    ['flematico', 'Avanzo a un ritmo constante y predecible; no me desespero por la velocidad siempre que el flujo sea seguro y claro.'],
    ['sanguineo', 'A veces me cuesta mantener el tablero al día porque prefiero estar creando, coordinando con personas o resolviendo cosas en vivo.'],
  ]),
  question('Reacción ante el cambio repentino', 'Un cliente solicita un cambio drástico en el alcance del proyecto cuando el sprint ya estaba avanzado. Tu reacción es:', [
    ['melancolico', 'Me genera incomodidad y resistencia; exijo revisar el SLA, las especificaciones iniciales y reevaluar el impacto en costos y arquitectura.'],
    ['sanguineo', 'Me entusiasma el nuevo giro creativo; lo veo como una oportunidad para hacer algo aún más innovador y vistoso.'],
    ['colerico', 'Acepto el desafío si representa una ventaja estratégica o económica, y exijo al equipo acelerar el paso para cumplir la nueva meta.'],
    ['flematico', 'Tomo una pausa para asimilarlo con calma, evito discutir y me adapto al cambio paso a paso sin perder la serenidad.'],
  ]),
  question('Desarrollo profesional y formación', 'Al facilitar un taller o capacitar a docentes/clientes en herramientas digitales o IA (Gemini):', [
    ['sanguineo', 'Hago la sesión divertida, interactiva y participativa; busco que la gente se emocione y pierda el miedo a la tecnología.'],
    ['melancolico', 'Estructuro el contenido paso a paso, con guías impecables, verificando que los conceptos pedagógicos y técnicos queden claros y exactos.'],
    ['colerico', 'Me enfoco en que los asistentes apliquen de inmediato lo aprendido para resolver un reto práctico concreto en tiempo récord.'],
    ['flematico', 'Acompaño con paciencia a quienes se quedan atrás, respondiendo sus dudas con calidez y creando un espacio de aprendizaje seguro.'],
  ]),
  question('Toma de decisiones', 'Cuando debes tomar una decisión importante en un proyecto y no hay tiempo suficiente:', [
    ['colerico', 'Decido por intuición y experiencia de forma contundente; prefiero equivocarme por actuar rápido que quedarme paralizado.'],
    ['melancolico', 'Siento frustración si no tengo suficientes datos; me esfuerzo por buscar información mínima verificable antes de comprometerme.'],
    ['flematico', 'Busco la opción más segura, la que cause menor conflicto o menor alteración a los procesos ya establecidos.'],
    ['sanguineo', 'Consulto rápidamente con las personas clave, busco consenso y me inclino por la alternativa que genere mayor entusiasmo.'],
  ]),
  question('Gestión de la presión y tiempos límite', 'En semanas de cierre trimestral (revisión de OKRs en la RAE o entrega masiva de licencias/software):', [
    ['colerico', 'La adrenalina me activa; trabajo con una intensidad febril y empujo a todos a cruzar la meta sin pretextos.'],
    ['flematico', 'Soy el ancla del equipo: mientras otros se estresan, mantengo la compostura y sigo trabajando sin perder los estribos.'],
    ['melancolico', 'Me concentro en no descuidar ningún detalle crítico de calidad ni de seguridad a pesar de la prisa del reloj.'],
    ['sanguineo', 'Mantengo alta la moral del equipo con humor y optimismo, aunque a veces requiero ayuda para no dispersarme en tareas secundarias.'],
  ]),
  question('Aversión y malestar laboral', '¿Cuál de las siguientes situaciones en el laboratorio te genera mayor frustración o agotamiento?', [
    ['colerico', 'La lentitud, la indecisión constante y las reuniones largas donde no se toma ninguna acción concreta.'],
    ['melancolico', 'El trabajo desordenado, la improvisación, la falta de estándares de calidad y los errores por descuido.'],
    ['sanguineo', 'Estar aislado en tareas monótonas y mecánicas frente a una pantalla durante semanas sin contacto humano.'],
    ['flematico', 'Los ambientes de confrontación agresiva, la presión desmedida y la falta de claridad en las expectativas.'],
  ]),
  question('Enfoque en calidad vs velocidad', 'Si tuvieras que elegir entre entregar una solución 100% libre de fallas técnicas o lanzarla a tiempo para validar con clientes reales:', [
    ['melancolico', 'Prefiero pulir la arquitectura y validar exhaustivamente; entregar algo defectuoso compromete nuestra reputación técnica.'],
    ['colerico', 'Prefiero lanzar a tiempo para ganar mercado y cumplir el SLA pactado; los detalles menores se corrigen en el siguiente sprint.'],
    ['sanguineo', 'Prefiero lanzar una versión funcional visualmente atractiva que cautive a los primeros usuarios (Early Adopters).'],
    ['flematico', 'Prefiero consensuarlo con el equipo y el cliente para tomar una decisión equilibrada que no sobrecargue a nadie.'],
  ]),
  question('Manejo del conflicto interpersonal', 'Cuando surge una discusión tensa entre miembros de una célula respecto a la asignación de tareas:', [
    ['flematico', 'Busco mediar con tranquilidad, escuchar ambas posturas y proponer un punto medio que preserve la armonía del grupo.'],
    ['colerico', 'Confronto la situación directamente, expongo la realidad sin rodeos y zanjo el debate definiendo quién hace qué.'],
    ['sanguineo', 'Trato de aligerar la tensión con empatía, recordando el propósito común e invitando a no tomarlo de forma personal.'],
    ['melancolico', 'Recurro a los acuerdos formales del proyecto (roles, checklist de la fase y cronograma) para que los hechos determinen la razón.'],
  ]),
  question('Innovación y curiosidad', 'Cuando surge una nueva tecnología o actualización (ej. un nuevo modelo de Vertex AI o cambios en Google Workspace):', [
    ['sanguineo', 'La pruebo de inmediato con curiosidad lúdica, imaginando casos de uso sorprendentes para nuestros clientes.'],
    ['melancolico', 'Leo la documentación técnica oficial, analizo sus capacidades, limitaciones y posibles brechas de ciberseguridad.'],
    ['colerico', 'Pregunto de inmediato: ¿Cómo podemos empaquetar esto en una solución vendible o acelerar nuestros desarrollos?'],
    ['flematico', 'Observo cómo evoluciona y cómo la implementan otros antes de modificar nuestros procesos habituales.'],
  ]),
  question('Atención al detalle y metodología', "En la fase de 'Trayectoria' (Planeación), al completar las listas de verificación (checklists) de proyecto:", [
    ['melancolico', 'Reviso minuciosamente cada punto; me aseguro de que los entornos, licencias y planes de contingencia estén documentados.'],
    ['colerico', 'Completo lo necesario para asegurar la viabilidad y prefiero delegar o acelerar la verificación para empezar la acción.'],
    ['sanguineo', 'Entiendo su importancia, pero me resulta tedioso el trabajo de formato administrativo; prefiero la ejecución dinámica.'],
    ['flematico', 'Sigo el checklist con disciplina y tranquilidad; me da seguridad tener una guía clara para trabajar sin imprevistos.'],
  ]),
  question('Propósito y sentido de logro', 'Al finalizar un gran proyecto en 38° Lab, ¿qué te produce mayor satisfacción personal?', [
    ['colerico', 'Haber alcanzado la meta fijada a tiempo, superando los obstáculos y demostrando resultados contundentes.'],
    ['sanguineo', 'La emoción y gratitud del cliente o de los docentes, y haber compartido una experiencia vibrante con mi equipo.'],
    ['melancolico', 'La excelencia y solidez de la solución entregada: saber que la arquitectura y los procesos quedaron perfectamente estructurados.'],
    ['flematico', 'Ver que la vida cotidiana de las personas realmente mejoró y que logramos la meta trabajando en un clima de respeto y unión.'],
  ]),
];

export function scoreAnswers(answers: readonly (number | null)[], tieChoice?: Temperament) {
  if (answers.length !== questions.length) throw new Error('Completa las 16 preguntas.');
  const scores: Record<Temperament, number> = { colerico: 0, sanguineo: 0, melancolico: 0, flematico: 0 };
  answers.forEach((answer, index) => {
    if (answer === null || !Number.isInteger(answer) || !questions[index].options[answer]) throw new Error('Respuesta inválida.');
    scores[questions[index].options[answer].profile] += 1;
  });
  const ranked = (Object.keys(scores) as Temperament[]).sort((a, b) => scores[b] - scores[a]);
  let tied = ranked.filter(key => scores[key] === scores[ranked[0]]);
  for (const indexes of [[0, 3, 8, 12], [0, 8]]) {
    if (tied.length === 1) break;
    const count = (key: Temperament) => indexes.filter(index => questions[index].options[answers[index]!].profile === key).length;
    const max = Math.max(...tied.map(count));
    tied = tied.filter(key => count(key) === max);
  }
  if (tieChoice && (tied.length < 2 || !tied.includes(tieChoice))) throw new Error('Desempate inválido.');
  const dominant = tieChoice ?? (tied.length === 1 ? tied[0] : null);
  const secondScore = Math.max(...ranked.filter(key => key !== dominant).map(key => scores[key]));
  const gap = dominant ? scores[dominant] - secondScore : 0;
  const secondary = dominant && gap >= 1 && gap <= 2 ? ranked.filter(key => key !== dominant && scores[key] === secondScore) : [];
  return { scores, dominant, secondary, tied };
}
