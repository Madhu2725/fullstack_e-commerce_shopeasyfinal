import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async e => {
    e.preventDefault();
    setError('');
    setIsSubmitting(true);
    try {
      await login(form.email, form.password);
      navigate('/products');
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to log in. Please check your email and password.');
      setIsSubmitting(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <aside className="auth-showcase" aria-label="ShopEase benefits">
          <div className="showcase-brand">ShopEase</div>
          <div className="showcase-copy">
            <span className="showcase-eyebrow">A better way to shop</span>
            <h2>Everything you love, all in one place.</h2>
            <p>Track orders, save your cart, and discover products curated for you.</p>
          </div>
          <div className="showcase-footer">
            <div className="showcase-avatars" aria-hidden="true">
              <span>JS</span><span>AM</span><span>RK</span>
            </div>
            <p><strong>Trusted by shoppers</strong><br />Fast, simple and secure</p>
          </div>
        </aside>

        <section className="auth-form-panel">
          <div className="auth-heading">
            <span className="auth-kicker">Member login</span>
            <h2>Welcome back</h2>
            <p>Sign in to continue shopping</p>
          </div>
          {error && (
            <div className="error-msg" role="alert" aria-live="assertive">
              {error}
            </div>
          )}
          <form onSubmit={handleSubmit}>
            <div className="form-field">
              <label htmlFor="login-email">Email address</label>
              <input
                id="login-email"
                type="email"
                placeholder="you@example.com"
                autoComplete="email"
                required
                disabled={isSubmitting}
                value={form.email}
                onChange={e => setForm({ ...form, email: e.target.value })}
              />
            </div>
            <div className="form-field">
              <div className="password-label-row">
                <label htmlFor="login-password">Password</label>
              </div>
              <div className="password-field">
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  required
                  disabled={isSubmitting}
                  value={form.password}
                  onChange={e => setForm({ ...form, password: e.target.value })}
                />
                <button
                  type="button"
                  className="password-toggle"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  aria-pressed={showPassword}
                  onClick={() => setShowPassword(current => !current)}
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
            </div>
            <button
              type="submit"
              className="btn-primary btn-full login-button"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <><span className="login-spinner" aria-hidden="true"></span>Signing in...</>
              ) : 'Continue to ShopEase'}
            </button>
          </form>
          <p className="auth-footer">New to ShopEase? <Link to="/register">Create an account</Link></p>
        </section>
      </div>
    </div>
  );
}
