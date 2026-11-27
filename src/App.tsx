import { useRef, useState, type FormEvent } from 'react';
import { accessConfig, startTest, type StartTest } from './config';
import { fields, localDateString, validateField, type FieldName, type Profile } from './validation';
import Assessment from './Assessment';

const emptyProfile: Profile = { firstName: '', lastName: '', email: '', birthDate: '', jobTitle: '', company: '' };

export default function App({ onStart = startTest }: { onStart?: StartTest | null }) {
  const [values, setValues] = useState<Profile>(emptyProfile);
  const [errors, setErrors] = useState<Partial<Profile>>({});
  const [status, setStatus] = useState('');
  const [busy, setBusy] = useState(false);
  const [today, setToday] = useState(localDateString);
  const [logoFailed, setLogoFailed] = useState(false);
  const [participant, setParticipant] = useState<Profile | null>(null);
  const submitting = useRef(false);
  const inputs = useRef<Partial<Record<FieldName, HTMLInputElement | null>>>({});

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting.current) return;
    const nextErrors: Partial<Profile> = {};
    const profile = { ...values };
    for (const { name } of fields) {
      profile[name] = values[name].trim();
      nextErrors[name] = validateField(name, profile[name]);
    }
    setErrors(nextErrors);
    const invalid = fields.find(({ name }) => nextErrors[name]);
    if (invalid) {
      setStatus('Revisa los campos indicados para continuar.');
      inputs.current[invalid.name]?.focus();
      return;
    }
    if (!onStart) {
      setParticipant(profile);
      return;
    }
    submitting.current = true;
    setBusy(true);
    setStatus('');
    try { await onStart(profile); }
    catch { setStatus('No pudimos iniciar el test. Inténtalo de nuevo.'); }
    finally { submitting.current = false; setBusy(false); }
  }

  if (participant) return <Assessment participant={participant} onRestart={() => { setParticipant(null); setValues(emptyProfile); setStatus(''); }} />;

  return <main>
    <section className="access-card" aria-labelledby="access-title">
      <header>
        <div className={`brand${logoFailed ? '' : ' brand--image'}`}>
          {logoFailed ? '38 GRADOS' : <div className="brand-logo"><img src={accessConfig.logoUrl} alt="38° Lab — Innovación y desarrollo" onError={() => setLogoFailed(true)} /></div>}
        </div>
        <span className="badge">ACCESO EXCLUSIVO</span>
        <h1 id="access-title">{accessConfig.title}</h1>
        <p className="description">{accessConfig.description}</p>
      </header>
      <form noValidate onSubmit={submit} aria-busy={busy}>
        <div className="fields">
          {fields.map(field => <div key={field.name}>
            <label htmlFor={field.name}>{field.label} <span className="required" aria-hidden="true">*</span></label>
            <input id={field.name} name={field.name} type={field.type || 'text'} autoComplete={field.autocomplete}
              ref={element => { inputs.current[field.name] = element; }}
              placeholder={field.placeholder} required maxLength={150} value={values[field.name]}
              max={field.type === 'date' ? today : undefined} disabled={busy}
              aria-invalid={Boolean(errors[field.name])} aria-describedby={`${field.name}-error`}
              onFocus={() => { if (field.type === 'date') setToday(localDateString()); }}
              onBlur={() => setErrors(previous => ({ ...previous, [field.name]: validateField(field.name, values[field.name]) }))}
              onInput={event => {
                const value = event.currentTarget.value;
                setValues(previous => ({ ...previous, [field.name]: value }));
                if (field.name in errors) setErrors(previous => ({ ...previous, [field.name]: validateField(field.name, value) }));
                setStatus('');
              }} />
            <p className="error" id={`${field.name}-error`}>{errors[field.name]}</p>
          </div>)}
        </div>
        <button type="submit" disabled={busy}><span className="spinner" hidden={!busy} aria-hidden="true" /><span>{busy ? 'Preparando tu test…' : 'Comenzar test →'}</span></button>
        <p className="description">Al completar el test, tus datos y respuestas se enviarán a 38° Lab para analizar los resultados.</p>
        <p id="form-status" role="status" aria-live="polite">{status}</p>
      </form>
    </section>
  </main>;
}
