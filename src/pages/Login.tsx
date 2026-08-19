import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Lock, Mail, ArrowRight, ShieldCheck } from 'lucide-react';
import { ClayCard } from '../components/common/ClayCard';
import { ClayButton } from '../components/common/ClayButton';
import { ClayInput } from '../components/common/ClayInput';
import { AIOrb } from '../components/ai-orb/AIOrb';
import { useAuth } from '../context/AuthContext';
import { useSystem } from '../context/SystemContext';

export const Login: React.FC = () => {
  const navigate = useNavigate();
  const { login, user } = useAuth();
  const { playTactileSound, addToast } = useSystem();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Please provide email and password.');
      return;
    }
    setError('');
    setIsLoading(true);
    try {
      await login(email, password);
      playTactileSound('zenith');
      addToast({
        type: 'zenith',
        title: 'Authentication Verified',
        message: 'Welcome back, Boss. All sub-systems online.',
      });
      // user is now set from login — check onboarded status
      const storedUser = JSON.parse(localStorage.getItem('zenith_boss_auth_v2') || '{}');
      navigate(storedUser?.onboarded ? '/dashboard' : '/onboarding');
    } catch (err: any) {
      setError(err.message || 'Failed to authenticate.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-clay-bg flex flex-col items-center justify-center p-4 sm:p-6 relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-200/30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-sky-200/30 rounded-full blur-3xl pointer-events-none" />

      <div className="w-full max-w-md space-y-6 relative z-10">
        {/* Brand & Orb Header */}
        <div className="text-center space-y-3">
          <AIOrb size="md" showStatus={false} className="mx-auto" />
          <div>
            <h1 className="text-3xl font-black text-slate-800 tracking-tight font-heading">
              ZENITH
            </h1>
            <p className="text-xs font-bold text-indigo-600 tracking-widest uppercase mt-0.5">
              Your intelligence. Evolved.
            </p>
          </div>
        </div>

        {/* Main Clay Login Card */}
        <ClayCard className="p-7 sm:p-8 space-y-5">
          <div className="text-center pb-2 border-b border-slate-200/60">
            <h2 className="text-lg font-bold text-slate-800 font-heading">
              Access Private Operating System
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Authenticate into your secure second brain
            </p>
          </div>

          {error && (
            <div className="p-3 rounded-2xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold">
              {error}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <ClayInput
              label="Email Directive"
              type="email"
              placeholder="boss@zenith.ai"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              leftIcon={<Mail className="w-4 h-4" />}
              required
            />

            <ClayInput
              label="Security Key"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              leftIcon={<Lock className="w-4 h-4" />}
              required
            />

            <ClayButton
              type="submit"
              variant="primary"
              size="lg"
              className="w-full mt-2"
              isLoading={isLoading}
              rightIcon={<ArrowRight className="w-4 h-4" />}
            >
              Authenticate
            </ClayButton>
          </form>

          <div className="text-center text-xs text-slate-500 pt-1">
            Don't have a secure neural enclave?{' '}
            <Link to="/signup" className="font-bold text-indigo-600 hover:underline">
              Create Enclave
            </Link>
          </div>
        </ClayCard>
      </div>
    </div>
  );
};
