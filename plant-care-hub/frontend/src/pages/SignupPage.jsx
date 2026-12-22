import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Leaf, User, Mail, Lock, Eye, EyeOff, AlertCircle, CheckCircle, Loader } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

// Password strength rules
const RULES = [
  { label: 'At least 6 characters', test: (p) => p.length >= 6 },
  { label: 'Contains a number', test: (p) => /\d/.test(p) },
  { label: 'Contains a letter', test: (p) => /[a-zA-Z]/.test(p) },
];

export default function SignupPage({ onNavigate }) {
  const { register, loading } = useAuth();

  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [showPass, setShowPass] = useState(false);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [touched, setTouched] = useState({});

  const set = (key, val) => {
    setForm((f) => ({ ...f, [key]: val }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: '' }));
    setServerError('');
  };

  const touch = (key) => setTouched((t) => ({ ...t, [key]: true }));

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = 'Name is required';
    else if (form.name.trim().length < 2) errs.name = 'Name must be at least 2 characters';

    if (!form.email.trim()) errs.email = 'Email is required';
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) errs.email = 'Enter a valid email address';

    if (!form.password) errs.password = 'Password is required';
    else if (form.password.length < 6) errs.password = 'Password must be at least 6 characters';

    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setTouched({ name: true, email: true, password: true });
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }

    const result = await register(form);
    if (!result.success) setServerError(result.message);
  };

  const passRules = RULES.map((r) => ({ ...r, passed: r.test(form.password) }));
  const passStrength = passRules.filter((r) => r.passed).length;
  const strengthColor = passStrength === 3 ? 'bg-emerald-500' : passStrength === 2 ? 'bg-amber-400' : 'bg-red-400';
  const strengthLabel = passStrength === 3 ? 'Strong' : passStrength === 2 ? 'Medium' : passStrength === 1 ? 'Weak' : '';

  return (
    <div className="auth-bg">
      {/* Background blobs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-32 -right-32 w-96 h-96 bg-emerald-100 rounded-full opacity-40 blur-3xl" />
        <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-sage-100 rounded-full opacity-30 blur-3xl" />
      </div>

      <div className="relative w-full max-w-md animate-slide-up">
        <div className="bg-white rounded-3xl shadow-xl border border-stone-100 overflow-hidden">
          {/* Header strip */}
          <div className="bg-gradient-to-r from-emerald-800 to-emerald-700 px-8 py-8 text-center">
            <div className="inline-flex items-center justify-center w-14 h-14 bg-white/15 rounded-2xl mb-3">
              <Leaf size={26} className="text-white" />
            </div>
            <h1 className="font-display text-2xl font-bold text-white">Create Account</h1>
            <p className="text-emerald-200 text-sm mt-1">Start caring for your plants</p>
          </div>

          {/* Form */}
          <div className="px-8 py-8">
            {serverError && (
              <div className="flex items-center gap-2 bg-red-50 border border-red-100 text-red-600 rounded-xl px-4 py-3 text-sm mb-5 animate-slide-up">
                <AlertCircle size={15} className="flex-shrink-0" />
                {serverError}
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              {/* Name */}
              <div>
                <label className="text-xs font-medium text-stone-600 block mb-1.5">Full Name</label>
                <div className="relative">
                  <User size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400" />
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => set('name', e.target.value)}
                    onBlur={() => touch('name')}
                    placeholder="Your name"
                    className={`input pl-10 ${errors.name && touched.name ? 'border-red-300 focus:ring-red-300' : ''}`}
                    autoComplete="name"
                  />
                </div>
                {errors.name && touched.name && (
                  <p className="text-xs text-red-500 mt-1 flex items-center gap-1">
                    <AlertCircle size={11} /> {errors.name}
                  </p>
                )}
              </div>

              {/* Email */}
              <div>
                <label className="text-xs font-medium text-stone-600 block mb-1.5">Email address</label>
                <div className="relative">
                  <Mail size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400" />
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => set('email', e.target.value)}
                    onBlur={() => touch('email')}
                    placeholder="you@example.com"
                    className={`input pl-10 ${errors.email && touched.email ? 'border-red-300 focus:ring-red-300' : ''}`}
                    autoComplete="email"
                  />
                </div>
                {errors.email && touched.email && (
                  <p className="text-xs text-red-500 mt-1 flex items-center gap-1">
                    <AlertCircle size={11} /> {errors.email}
                  </p>
                )}
              </div>

              {/* Password */}
              <div>
                <label className="text-xs font-medium text-stone-600 block mb-1.5">Password</label>
                <div className="relative">
                  <Lock size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400" />
                  <input
                    type={showPass ? 'text' : 'password'}
                    value={form.password}
                    onChange={(e) => set('password', e.target.value)}
                    onBlur={() => touch('password')}
                    placeholder="Min. 6 characters"
                    className={`input pl-10 pr-10 ${errors.password && touched.password ? 'border-red-300 focus:ring-red-300' : ''}`}
                    autoComplete="new-password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass(!showPass)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600 transition-colors"
                  >
                    {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
                  </button>
                </div>
                {errors.password && touched.password && (
                  <p className="text-xs text-red-500 mt-1 flex items-center gap-1">
                    <AlertCircle size={11} /> {errors.password}
                  </p>
                )}

                {/* Password strength indicator */}
                {form.password.length > 0 && (
                  <div className="mt-2 space-y-1.5">
                    <div className="flex items-center justify-between">
                      <div className="flex gap-1 flex-1">
                        {[0, 1, 2].map((i) => (
                          <div
                            key={i}
                            className={`h-1 flex-1 rounded-full transition-all duration-300 ${
                              i < passStrength ? strengthColor : 'bg-stone-100'
                            }`}
                          />
                        ))}
                      </div>
                      {strengthLabel && (
                        <span className="text-xs text-stone-400 ml-2">{strengthLabel}</span>
                      )}
                    </div>
                    <div className="space-y-1">
                      {passRules.map((rule) => (
                        <p key={rule.label} className={`text-xs flex items-center gap-1.5 ${rule.passed ? 'text-emerald-600' : 'text-stone-400'}`}>
                          {rule.passed
                            ? <CheckCircle size={11} />
                            : <div className="w-2.5 h-2.5 rounded-full border border-stone-300" />
                          }
                          {rule.label}
                        </p>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                className="btn-primary w-full flex items-center justify-center gap-2 mt-2 py-3"
              >
                {loading ? <><Loader size={16} className="animate-spin" /> Creating account...</> : 'Create Account'}
              </button>
            </form>

            {/* Switch to login */}
            <p className="text-center text-sm text-stone-500 mt-6">
              Already have an account?{' '}
              <button
                onClick={() => onNavigate('login')}
                className="text-emerald-700 font-medium hover:underline"
              >
                Sign In
              </button>
            </p>
          </div>
        </div>

        <p className="text-center text-xs text-stone-400 mt-4">
          🌿 Your account is secure — passwords are encrypted
        </p>
      </div>
    </div>
  );
}
