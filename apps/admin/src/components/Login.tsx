import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { adminApi } from '../services/api';
import { ShieldCheck, Mail, Lock, Eye, EyeOff, Loader2, KeyRound, ArrowRight, X } from 'lucide-react';

export const Login: React.FC = () => {
  const { login } = useAuth();
  const { success, error } = useToast();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const [showForgotModal, setShowForgotModal] = useState(false);
  const [forgotEmail, setForgotEmail] = useState('');
  const [forgotLoading, setForgotLoading] = useState(false);
  const [forgotMsg, setForgotMsg] = useState<string | null>(null);

  const [resetToken, setResetToken] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [showResetForm, setShowResetForm] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setIsLoading(true);

    try {
      await login({ email: email.trim(), password });
      success('Welcome back, Administrator!');
    } catch (err: any) {
      setErrorMessage(err.message || 'Invalid administrator credentials');
      error(err.message || 'Authentication rejected');
    } finally {
      setIsLoading(false);
    }
  };

  const handleForgotPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setForgotLoading(true);
    setForgotMsg(null);
    try {
      const res = await adminApi.forgotPassword(forgotEmail.trim());
      setForgotMsg(res.message);
      if (res.debugToken) {
        setResetToken(res.debugToken);
        setShowResetForm(true);
      }
    } catch (err: any) {
      setForgotMsg(err.message || 'Password reset request failed');
    } finally {
      setForgotLoading(false);
    }
  };

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setForgotLoading(true);
    try {
      await adminApi.resetPassword({ token: resetToken.trim(), newPassword });
      success('Password reset successfully. You can now log in.');
      setShowForgotModal(false);
      setShowResetForm(false);
    } catch (err: any) {
      error(err.message || 'Failed to reset password');
    } finally {
      setForgotLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0B0D10] flex flex-col justify-center items-center p-4 sm:p-6 selection:bg-[#8792FF] selection:text-[#0B0D10]">
      <div className="w-full max-w-md bg-[#13171D] border border-[#29313B] rounded-2xl p-8 sm:p-9 shadow-2xl space-y-7">
        {/* Header */}
        <div className="space-y-3 text-center">
          <div className="w-11 h-11 rounded-xl bg-[#1A2028] border border-[#29313B] flex items-center justify-center text-[#8792FF] mx-auto">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-[#F3F5F7] font-display tracking-tight">
              Administrator Sign In
            </h1>
            <p className="text-xs font-mono text-[#A1AAB5] mt-1">
              Amit Chauhan Portfolio &bull; Private CMS
            </p>
          </div>
        </div>

        {errorMessage && (
          <div role="alert" className="p-3 rounded-lg bg-rose-500/10 border border-rose-500/30 text-xs text-rose-300">
            {errorMessage}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label htmlFor="admin-email" className="block text-xs font-medium text-[#A1AAB5]">
              Administrator Email or ID
            </label>
            <div className="relative flex items-center">
              <Mail className="w-4 h-4 text-[#A1AAB5]/60 absolute left-3 pointer-events-none" />
              <input
                id="admin-email"
                type="text"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@example.com"
                className="w-full pl-9 pr-3.5 py-2.5 rounded-lg bg-[#0B0D10] border border-[#29313B] focus:border-[#8792FF] text-sm text-[#F3F5F7] placeholder:text-[#A1AAB5]/40 focus:outline-none transition-colors"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label htmlFor="admin-password" className="block text-xs font-medium text-[#A1AAB5]">
                Password
              </label>
              <button
                type="button"
                onClick={() => setShowForgotModal(true)}
                className="text-xs text-[#8792FF] hover:underline"
              >
                Forgot password?
              </button>
            </div>
            <div className="relative flex items-center">
              <Lock className="w-4 h-4 text-[#A1AAB5]/60 absolute left-3 pointer-events-none" />
              <input
                id="admin-password"
                type={showPassword ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                className="w-full pl-9 pr-10 py-2.5 rounded-lg bg-[#0B0D10] border border-[#29313B] focus:border-[#8792FF] text-sm text-[#F3F5F7] placeholder:text-[#A1AAB5]/40 focus:outline-none transition-colors"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute right-3 text-[#A1AAB5]/60 hover:text-[#F3F5F7] transition-colors"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-2.5 rounded-lg bg-[#8792FF] hover:bg-[#727FF5] text-[#0B0D10] font-semibold text-sm flex items-center justify-center gap-2 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Signing in...</span>
              </>
            ) : (
              <>
                <span>Sign In</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        <div className="pt-4 border-t border-[#29313B] text-center">
          <p className="text-[11px] text-[#A1AAB5] font-mono">
            Authorized Personnel Only &bull; Session ends on browser close
          </p>
        </div>
      </div>

      {/* Password Recovery Modal */}
      {showForgotModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl bg-[#13171D] border border-[#29313B] p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#29313B]">
              <div className="flex items-center gap-2 text-[#F3F5F7] font-semibold text-sm">
                <KeyRound className="w-4 h-4 text-[#8792FF]" />
                <span>Password Recovery</span>
              </div>
              <button
                type="button"
                onClick={() => {
                  setShowForgotModal(false);
                  setShowResetForm(false);
                }}
                aria-label="Close modal"
                className="p-1 rounded-md text-[#A1AAB5] hover:text-[#F3F5F7]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {!showResetForm ? (
              <form onSubmit={handleForgotPassword} className="space-y-4">
                <p className="text-xs text-[#A1AAB5] leading-relaxed">
                  Enter your administrator email to receive single-use password reset instructions.
                </p>

                <div className="space-y-1.5">
                  <label htmlFor="forgot-email" className="text-xs font-medium text-[#A1AAB5]">
                    Admin Email
                  </label>
                  <input
                    id="forgot-email"
                    type="email"
                    required
                    value={forgotEmail}
                    onChange={(e) => setForgotEmail(e.target.value)}
                    placeholder="admin@example.com"
                    className="w-full px-3.5 py-2 rounded-lg bg-[#0B0D10] border border-[#29313B] focus:border-[#8792FF] text-xs text-[#F3F5F7] focus:outline-none"
                  />
                </div>

                {forgotMsg && (
                  <div className="p-3 rounded-lg bg-[#1A2028] border border-[#29313B] text-xs text-[#F3F5F7]">
                    {forgotMsg}
                  </div>
                )}

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowForgotModal(false)}
                    className="px-4 py-2 rounded-lg bg-[#1A2028] text-xs text-[#A1AAB5] border border-[#29313B]"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={forgotLoading}
                    className="px-4 py-2 rounded-lg bg-[#8792FF] hover:bg-[#727FF5] text-xs text-[#0B0D10] font-semibold"
                  >
                    {forgotLoading ? 'Processing...' : 'Send Reset Link'}
                  </button>
                </div>
              </form>
            ) : (
              <form onSubmit={handleResetPassword} className="space-y-4">
                <p className="text-xs text-[#A1AAB5]">
                  Verification confirmed. Set your new administrative password.
                </p>

                <div className="space-y-1.5">
                  <label htmlFor="new-pw" className="text-xs font-medium text-[#A1AAB5]">
                    New Password (min 8 chars)
                  </label>
                  <input
                    id="new-pw"
                    type="password"
                    required
                    minLength={8}
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="Enter new password"
                    className="w-full px-3.5 py-2 rounded-lg bg-[#0B0D10] border border-[#29313B] focus:border-[#8792FF] text-xs text-[#F3F5F7] focus:outline-none"
                  />
                </div>

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="submit"
                    disabled={forgotLoading}
                    className="px-4 py-2 rounded-lg bg-[#8792FF] hover:bg-[#727FF5] text-xs text-[#0B0D10] font-semibold"
                  >
                    {forgotLoading ? 'Resetting...' : 'Save New Password'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
