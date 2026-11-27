import { useEffect, useRef, useState } from 'react';
import type { Profile } from './validation';
import { questions, scoreAnswers, type Temperament } from './questions';
import { profiles, tieOptions } from './profiles';
import { saveEvaluation } from './saveEvaluation';

export default function Assessment({ participant, onRestart }: { participant: Profile; onRestart: () => void }) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>(() => questions.map(() => null));
  const [tieChoice, setTieChoice] = useState<Temperament>();
  const [finished, setFinished] = useState(false);
  const [audience, setAudience] = useState<'personal' | 'direction'>('personal');
  const [copyStatus, setCopyStatus] = useState('');
  const [evaluationId] = useState(() => crypto.randomUUID());
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'saved' | 'error'>('idle');
  const saving = useRef(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const complete = answers.every(answer => answer !== null);
  const result = complete ? scoreAnswers(answers, tieChoice) : null;
  const tieStep = step === questions.length;
  const question = questions[Math.min(step, questions.length - 1)];
  useEffect(() => { heading.current?.focus(); window.scrollTo(0, 0); }, [step, finished]);

  function next() {
    if (answers[step] === null) return;
    if (step < questions.length - 1) setStep(step + 1);
    else if (result?.dominant) finish();
    else setStep(questions.length);
  }
  function previous() {
    setTieChoice(undefined);
    setStep(Math.max(0, step - 1));
  }
  async function persist() {
    if (saving.current || saveStatus === 'saved') return;
    saving.current = true;
    setSaveStatus('saving');
    try { await saveEvaluation(evaluationId, participant, answers, tieChoice); setSaveStatus('saved'); }
    catch { setSaveStatus('error'); }
    finally { saving.current = false; }
  }
  function finish() { setFinished(true); void persist(); }
  const percent = (points: number) => `${(points / questions.length * 100).toLocaleString('es-CO', { maximumFractionDigits: 2 })}%`;
  const selectedProfile = result?.dominant ? profiles[result.dominant] : null;
  async function copyReport() {
    if (!result || !selectedProfile) return;
    const report = [
      '38° Lab · Perfil de trabajo', `${participant.firstName} ${participant.lastName} · ${participant.jobTitle} · ${participant.company}`,
      `Dominante: ${selectedProfile.name} (${selectedProfile.element})`,
      result.secondary.length ? `Complementario: ${result.secondary.map(key => profiles[key].name).join(', ')}` : '',
      ...Object.entries(result.scores).map(([key, value]) => `${profiles[key as Temperament].name}: ${value}/16 (${percent(value)})`),
      selectedProfile.title, selectedProfile.description,
      `Motor: ${selectedProfile.motor}`, `Decisiones: ${selectedProfile.decision}`,
      `Aporte al equipo: ${selectedProfile.contribution}`, `Oportunidad de mejora: ${selectedProfile.improvement}`,
    ].filter(Boolean).join('\n\n');
    try { await navigator.clipboard.writeText(report); setCopyStatus('Informe copiado. Puedes compartirlo cuando quieras.'); }
    catch { setCopyStatus('No se pudo copiar. Usa Imprimir / Guardar PDF para obtener el informe.'); }
  }

  return <main className="assessment"><div className="assessment-shell">
    <div className="assessment-brand">38° <span>Lab</span><small>Tu estilo de trabajo</small></div>
    {finished && result && selectedProfile ? <>
      <section className="quiz-card no-print" aria-label="Guardado de la evaluación">
        <p role="status">{saveStatus === 'saved' ? 'Evaluación guardada para analítica.' : saveStatus === 'saving' ? 'Guardando evaluación…' : 'No se ha confirmado el guardado. Tu resultado sigue disponible en esta sesión.'}</p>
        {saveStatus === 'error' && <button onClick={persist}>Reintentar guardado</button>}
      </section>
      <section className="quiz-card result-summary">
        <p className="eyebrow">{participant.firstName} {participant.lastName} · {participant.jobTitle}</p>
        <h1 ref={heading} tabIndex={-1}>Resultado: <span>{selectedProfile.name} ({selectedProfile.element})</span></h1>
        <p>{selectedProfile.title}</p>
        {result.secondary.length > 0 && <p>Perfil complementario: <strong>{result.secondary.map(key => profiles[key].name).join(' y ')}</strong></p>}
        <div className="score-grid">{(Object.keys(result.scores) as Temperament[]).map(key => <div key={key}>
          <div className="score-label"><span>{profiles[key].name} ({profiles[key].element})</span><strong>{result.scores[key]} pts ({percent(result.scores[key])})</strong></div>
          <div className="score-track"><div style={{ width: percent(result.scores[key]), background: profiles[key].color }} /></div>
        </div>)}</div>
      </section>
      <div className="audience-switch no-print" aria-label="Vista del informe">
        <button aria-pressed={audience === 'personal'} onClick={() => setAudience('personal')}>1. Para ti</button>
        <button aria-pressed={audience === 'direction'} onClick={() => setAudience('direction')}>2. Para la Dirección</button>
      </div>
      <section className="quiz-card"><h2>{audience === 'personal' ? 'Tu estilo profesional' : 'Aporte y acompañamiento en el equipo'}</h2><p>{selectedProfile.description}</p></section>
      <div className="result-grid">
        <section className="quiz-card"><h2>{audience === 'personal' ? 'Tu motor en el trabajo' : 'Qué le motiva'}</h2><p>{selectedProfile.motor}</p></section>
        <section className="quiz-card"><h2>{audience === 'personal' ? 'Tu estilo al decidir' : 'Cómo toma decisiones'}</h2><p>{selectedProfile.decision}</p></section>
        <section className="quiz-card strength"><h2>Tu aporte al equipo</h2><p>{selectedProfile.contribution}</p></section>
        <section className="quiz-card improvement"><h2>Tu oportunidad de mejora</h2><p>{selectedProfile.improvement}</p></section>
      </div>
      <div className="report-actions no-print"><button onClick={copyReport}>Copiar informe para Dirección</button><button className="secondary" onClick={() => window.print()}>Imprimir / Guardar PDF</button><button className="secondary" onClick={onRestart}>Realizar nueva evaluación</button></div>
      <p role="status" className="no-print">{copyStatus}</p>
    </> : <>
      <section className="quiz-progress" aria-label="Progreso de la evaluación">
        <div><span>Progreso de la evaluación</span><strong>{tieStep ? 'Desempate' : `Pregunta ${step + 1} de ${questions.length} (${Math.round((step + 1) / questions.length * 100)}%)`}</strong></div>
        <progress value={Math.min(step + 1, questions.length)} max={questions.length} />
      </section>
      <section className="quiz-card">
        <p className="eyebrow">{tieStep ? 'Pregunta adicional · Desempate' : `Pregunta ${step + 1} de ${questions.length} · ${question.topic}`}</p>
        <h1 ref={heading} tabIndex={-1} id="question-title">{tieStep ? 'Cuando un proyecto crítico está en riesgo a última hora, ¿cuál es tu reacción más natural?' : question.text}</h1>
        {tieStep && <p>Esta respuesta define el perfil dominante sin modificar los 16 puntos de tu evaluación.</p>}
        <fieldset className="quiz-options" aria-labelledby="question-title">
          {(tieStep ? (result?.tied ?? []).map(key => ({ text: tieOptions[key], profile: key })) : question.options).map((option, index) => {
            const checked = tieStep ? tieChoice === option.profile : answers[step] === index;
            return <label className={`quiz-option${checked ? ' selected' : ''}`} key={`${step}-${option.profile}`}>
              <input type="radio" name={`question-${step}`} checked={checked} onChange={() => {
                if (tieStep) setTieChoice(option.profile);
                else { setAnswers(previous => previous.map((value, i) => i === step ? index : value)); setTieChoice(undefined); }
              }} /><span>{option.text}</span>
            </label>;
          })}
        </fieldset>
        <div className="quiz-navigation"><button className="secondary" disabled={step === 0} onClick={previous}>← Anterior</button><span>Selecciona la opción más afín a ti</span><button disabled={tieStep ? !tieChoice : answers[step] === null} onClick={tieStep ? finish : next}>{tieStep || step === questions.length - 1 ? 'Ver resultado →' : 'Siguiente →'}</button></div>
      </section>
      <p className="memory-note">Al completar la evaluación se enviarán tus datos, respuestas y resultado para analítica de 38° Lab. Si recargas antes de terminar, perderás el avance.</p>
    </>}
  </div></main>;
}
