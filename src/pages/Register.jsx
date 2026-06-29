import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Input from '../components/common/Input';
import Button from '../components/common/Button';

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [globalError, setGlobalError] = useState('');

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Nome obbligatorio';
    if (!form.email) e.email = 'Email obbligatoria';
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Email non valida';
    if (!form.password) e.password = 'Password obbligatoria';
    else if (form.password.length < 8) e.password = 'Almeno 8 caratteri';
    if (form.password !== form.confirm) e.confirm = 'Le password non corrispondono';
    return e;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const e2 = validate();
    if (Object.keys(e2).length) { setErrors(e2); return; }
    setLoading(true);
    setGlobalError('');
    try {
      await register({ name: form.name, email: form.email, password: form.password });
      navigate('/dashboard');
    } catch (err) {
      setGlobalError(err.message || 'Errore durante la registrazione.');
    } finally {
      setLoading(false);
    }
  };

  const set = (field) => (e) => {
    setForm(f => ({ ...f, [field]: e.target.value }));
    setErrors(er => ({ ...er, [field]: undefined }));
  };

  const perks = ['Metti a reddito gli oggetti inutilizzati', 'Accedi a migliaia di articoli in tutta Italia', 'Comunità verificata e sicura', 'Gratuito per sempre'];

  return (
    <div className="min-h-screen flex dark:bg-gray-950">
      {/* Left panel */}
      <div className="hidden lg:flex flex-1 bg-gradient-to-br from-emerald-500 to-primary-600 flex-col justify-between p-12">
        <Link to="/" className="flex items-center gap-2">
          <span className="text-3xl">🔄</span>
          <span className="text-2xl font-bold text-white">Praesta</span>
        </Link>
        <div>
          <h2 className="text-4xl font-bold text-white leading-tight mb-6">
            Unisciti a chi<br />condivide già.
          </h2>
          <ul className="flex flex-col gap-3">
            {perks.map(p => (
              <li key={p} className="flex items-center gap-3 text-primary-100">
                <svg className="w-5 h-5 text-white flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span className="text-sm">{p}</span>
              </li>
            ))}
          </ul>
        </div>
        <p className="text-primary-200 text-sm">«Ho guadagnato €200 in un mese prestando solo la mia fotocamera.» — Giulia, Roma</p>
      </div>

      {/* Right panel */}
      <div className="flex-1 flex flex-col justify-center items-center px-4 sm:px-8 py-12 overflow-y-auto">
        <div className="lg:hidden mb-8 flex items-center gap-2">
          <span className="text-3xl">🔄</span>
          <span className="text-2xl font-bold text-gray-900 dark:text-white">Praesta</span>
        </div>

        <div className="w-full max-w-sm">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">Crea il tuo account</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-8">Gratis e senza impegno.</p>

          {globalError && (
            <div className="mb-4 px-4 py-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl text-sm text-red-600 dark:text-red-400">
              {globalError}
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <Input
              label="Nome completo"
              type="text"
              placeholder="Mario Rossi"
              value={form.name}
              onChange={set('name')}
              error={errors.name}
              autoComplete="name"
            />
            <Input
              label="Email"
              type="email"
              placeholder="nome@esempio.it"
              value={form.email}
              onChange={set('email')}
              error={errors.email}
              autoComplete="email"
            />
            <Input
              label="Password"
              type="password"
              placeholder="Almeno 8 caratteri"
              value={form.password}
              onChange={set('password')}
              error={errors.password}
              hint="Usa almeno 8 caratteri con lettere e numeri."
              autoComplete="new-password"
            />
            <Input
              label="Conferma password"
              type="password"
              placeholder="Ripeti la password"
              value={form.confirm}
              onChange={set('confirm')}
              error={errors.confirm}
              autoComplete="new-password"
            />

            <p className="text-xs text-gray-400 dark:text-gray-500 leading-relaxed">
              Registrandoti accetti i nostri{' '}
              <a href="#" className="text-primary-600 dark:text-primary-400 hover:underline">Termini di servizio</a>
              {' '}e la{' '}
              <a href="#" className="text-primary-600 dark:text-primary-400 hover:underline">Privacy Policy</a>.
            </p>

            <Button type="submit" fullWidth loading={loading} size="lg">
              Crea account
            </Button>
          </form>

          <p className="mt-8 text-center text-sm text-gray-500 dark:text-gray-400">
            Hai già un account?{' '}
            <Link to="/login" className="text-primary-600 dark:text-primary-400 font-medium hover:underline">
              Accedi
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
