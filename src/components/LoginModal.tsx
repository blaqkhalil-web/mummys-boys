import { useEffect, useState } from 'react';
import { X, User, Lock, Mail, ArrowRight, Check } from 'lucide-react';
import { useToast } from '@/components/Toast';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLogin: (name: string) => void;
}

export default function LoginModal({ isOpen, onClose, onLogin }: LoginModalProps) {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { showToast } = useToast();

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email || !password || (isSignUp && !name)) {
      showToast('Please fill in all fields', 'warning');
      return;
    }

    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 800));

    const displayName = (isSignUp ? name : email.split('@')[0]).trim();
    onLogin(displayName);

    setIsLoading(false);
    onClose();
    setEmail('');
    setPassword('');
    setName('');
    setIsSignUp(false);
  };

  const benefits = [
    'Early access to drops',
    'Member-only pricing',
    'Free shipping on all orders',
    'Exclusive content',
  ];

  return (
    <>
      <div className="fixed inset-0 z-[200] bg-black/60 backdrop-blur-sm transition-opacity" onClick={onClose} />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="login-modal-title"
        className="fixed left-1/2 top-1/2 z-[201] w-full max-w-md -translate-x-1/2 -translate-y-1/2 px-4"
      >
        <div className="panel-surface-strong max-h-[calc(100vh-2rem)] overflow-y-auto rounded-3xl">
          <div className="relative overflow-hidden px-8 pb-6 pt-10">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(184,255,125,0.18),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(255,143,86,0.16),transparent_34%)]" />
            <button
              onClick={onClose}
              className="absolute right-4 top-4 rounded-lg p-2 text-[color:var(--text-muted)] transition-all hover:bg-white/5 hover:text-[color:var(--text-primary)]"
              aria-label="Close sign-in modal"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="relative text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[color:var(--accent)] shadow-lg shadow-[rgba(159,255,88,0.25)]">
                <User className="h-7 w-7 text-[color:var(--accent-ink)]" />
              </div>
              <h2 id="login-modal-title" className="mb-1 font-tech text-2xl font-bold tracking-wide text-[color:var(--text-primary)]">
                {isSignUp ? 'Create Account' : 'Welcome Back'}
              </h2>
              <p className="font-tech tracking-wide text-[color:var(--text-secondary)]">
                {isSignUp ? "Join the mummy's boys family" : 'Sign in to your account'}
              </p>
            </div>
          </div>

          <div className="px-8 pb-8">
            <form onSubmit={handleSubmit} className="space-y-4">
              {isSignUp && (
                <div>
                  <label className="label-tech mb-2 block text-[color:var(--text-muted)]">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[color:var(--text-muted)]" />
                    <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="John Doe" className="input-future pl-12" />
                  </div>
                </div>
              )}

              <div>
                <label className="label-tech mb-2 block text-[color:var(--text-muted)]">Email</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[color:var(--text-muted)]" />
                  <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" className="input-future pl-12" />
                </div>
              </div>

              <div>
                <label className="label-tech mb-2 block text-[color:var(--text-muted)]">Password</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[color:var(--text-muted)]" />
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter at least 6 characters"
                    minLength={6}
                    className="input-future pl-12"
                  />
                </div>
              </div>

              <button type="submit" disabled={isLoading} className="mt-6 w-full btn-future">
                <span className="flex items-center justify-center gap-2">
                  {isLoading ? (
                    <>
                      <div className="h-4 w-4 animate-spin rounded-full border-2 border-black/20 border-t-black" />
                      {isSignUp ? 'Creating account...' : 'Signing in...'}
                    </>
                  ) : (
                    <>
                      {isSignUp ? 'Create Account' : 'Sign In'}
                      <ArrowRight className="h-4 w-4" />
                    </>
                  )}
                </span>
              </button>
            </form>

            <div className="mt-6 text-center">
              <p className="font-tech text-[color:var(--text-secondary)]">
                {isSignUp ? 'Already have an account?' : "Don't have an account?"}
              </p>
              <button
                onClick={() => setIsSignUp(!isSignUp)}
                className="mt-1 font-tech font-semibold text-[color:var(--accent)] transition-colors hover:brightness-110"
              >
                {isSignUp ? 'Sign in instead' : 'Create an account'}
              </button>
            </div>

            {!isSignUp && (
              <div className="mt-8 border-t pt-6" style={{ borderColor: 'var(--line)' }}>
                <p className="label-tech mb-4 text-[color:var(--accent)]">Member Benefits</p>
                <div className="space-y-2">
                  {benefits.map((benefit) => (
                    <div key={benefit} className="flex items-center gap-2 text-sm text-[color:var(--text-secondary)]">
                      <Check className="h-4 w-4 text-[color:var(--accent)]" />
                      <span className="font-tech">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
