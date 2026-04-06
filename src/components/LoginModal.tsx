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
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 800));
    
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
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[200] transition-opacity"
        onClick={onClose}
      />

      {/* Modal */}
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="login-modal-title"
        className="fixed left-1/2 top-1/2 z-[201] w-full max-w-md -translate-x-1/2 -translate-y-1/2 px-4"
      >
        <div className="max-h-[calc(100vh-2rem)] overflow-y-auto rounded-3xl bg-white shadow-2xl">
          {/* Header */}
          <div className="relative px-8 pt-10 pb-6 bg-gradient-to-br from-emerald-50 to-white">
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 text-neutral-400 hover:text-neutral-900 hover:bg-white rounded-lg transition-all"
              aria-label="Close sign-in modal"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="text-center">
              <div className="w-14 h-14 bg-emerald-500 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-emerald-500/30">
                <User className="w-7 h-7 text-white" />
              </div>
              <h2
                id="login-modal-title"
                className="font-tech font-bold text-2xl text-neutral-900 mb-1 tracking-wide"
              >
                {isSignUp ? 'Create Account' : 'Welcome Back'}
              </h2>
              <p className="font-tech text-neutral-500 tracking-wide">
                {isSignUp ? 'Join the mummy\'s boys family' : 'Sign in to your account'}
              </p>
            </div>
          </div>

          {/* Form */}
          <div className="px-8 pb-8">
            <form onSubmit={handleSubmit} className="space-y-4">
              {isSignUp && (
                <div>
                  <label className="label-tech text-neutral-500 mb-2 block">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="John Doe"
                      className="input-future pl-12"
                    />
                  </div>
                </div>
              )}

              <div>
                <label className="label-tech text-neutral-500 mb-2 block">Email</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="input-future pl-12"
                  />
                </div>
              </div>

              <div>
                <label className="label-tech text-neutral-500 mb-2 block">Password</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    minLength={6}
                    className="input-future pl-12"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full btn-future mt-6"
              >
                <span className="flex items-center justify-center gap-2">
                  {isLoading ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      {isSignUp ? 'Creating account...' : 'Signing in...'}
                    </>
                  ) : (
                    <>
                      {isSignUp ? 'Create Account' : 'Sign In'}
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </span>
              </button>
            </form>

            {/* Toggle */}
            <div className="mt-6 text-center">
              <p className="font-tech text-neutral-500">
                {isSignUp ? 'Already have an account?' : "Don't have an account?"}
              </p>
              <button
                onClick={() => setIsSignUp(!isSignUp)}
                className="font-tech font-semibold text-emerald-600 hover:text-emerald-700 transition-colors mt-1"
              >
                {isSignUp ? 'Sign in instead' : 'Create an account'}
              </button>
            </div>

            {/* Benefits */}
            {!isSignUp && (
              <div className="mt-8 pt-6 border-t border-neutral-100">
                <p className="label-tech text-emerald-600 mb-4">Member Benefits</p>
                <div className="space-y-2">
                  {benefits.map((benefit) => (
                    <div key={benefit} className="flex items-center gap-2 text-sm text-neutral-600">
                      <Check className="w-4 h-4 text-emerald-500" />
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
