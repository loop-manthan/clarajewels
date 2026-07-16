import { useState } from 'react';
import SiteHeader from '../components/SiteHeader';
import { PrimaryButton } from '../components/Button';
import { useNavigate } from 'react-router-dom';

const API_URL = 'http://localhost:8000/api/v1';

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (isLogin) {
        const formData = new URLSearchParams();
        formData.append('username', email);
        formData.append('password', password);

        const res = await fetch(`${API_URL}/auth/login/access-token`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
          },
          body: formData,
        });

        if (!res.ok) {
          throw new Error('Invalid email or password');
        }

        const data = await res.json();
        localStorage.setItem('clarajewels_token', data.access_token);
        navigate('/');
      } else {
        const res = await fetch(`${API_URL}/users/`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            email,
            password,
            full_name: fullName,
          }),
        });

        if (!res.ok) {
          const data = await res.json();
          throw new Error(data.detail || 'Failed to create account');
        }

        // Auto login after signup
        setIsLogin(true);
        setError('Account created! Please log in.');
      }
    } catch (err: any) {
      setError(err.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-ivory text-ink">
      <SiteHeader />

      <section className="flex flex-col items-center justify-center pt-20 pb-24 px-4 sm:px-6 lg:px-8">
        <div className="w-full max-w-md bg-white rounded-3xl p-8 sm:p-10 shadow-soft ring-1 ring-blush-100">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-serif font-semibold text-ink">
              {isLogin ? 'Welcome Back' : 'Create Account'}
            </h1>
            <p className="mt-2 text-sm text-charcoal/70">
              {isLogin ? 'Sign in to access your orders and saved items.' : 'Join us to checkout faster and track your orders.'}
            </p>
          </div>

          {error && (
            <div className={`mb-6 p-4 rounded-xl text-sm ${error.includes('created') ? 'bg-green-50 text-green-700 ring-1 ring-green-200' : 'bg-red-50 text-red-700 ring-1 ring-red-200'}`}>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            {!isLogin && (
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal mb-2">Full Name</label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full rounded-xl border-0 py-3 px-4 text-ink ring-1 ring-inset ring-blush-200 focus:ring-2 focus:ring-inset focus:ring-gold-500 sm:text-sm sm:leading-6"
                />
              </div>
            )}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal mb-2">Email Address</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl border-0 py-3 px-4 text-ink ring-1 ring-inset ring-blush-200 focus:ring-2 focus:ring-inset focus:ring-gold-500 sm:text-sm sm:leading-6"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal mb-2">Password</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-xl border-0 py-3 px-4 text-ink ring-1 ring-inset ring-blush-200 focus:ring-2 focus:ring-inset focus:ring-gold-500 sm:text-sm sm:leading-6"
              />
            </div>

            <PrimaryButton type="submit" className="w-full mt-4" disabled={loading}>
              {loading ? 'Processing...' : (isLogin ? 'Sign In' : 'Sign Up')}
            </PrimaryButton>
          </form>

          <div className="mt-8 text-center">
            <button
              onClick={() => {
                setIsLogin(!isLogin);
                setError('');
              }}
              className="text-sm font-medium text-gold-600 hover:text-gold-700"
            >
              {isLogin ? "Don't have an account? Sign up" : 'Already have an account? Sign in'}
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
