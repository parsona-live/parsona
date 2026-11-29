'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Eye, EyeOff } from 'lucide-react';
import { ParsonaLogoMark } from '@/components/ui/parsona-logo';

// --- HELPER COMPONENTS (ICONS) ---

export const GoogleIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 48 48" aria-hidden="true">
    <path
      fill="#FFC107"
      d="M43.611 20.083H42V20H24v8h11.303c-1.649 4.657-6.08 8-11.303 8-6.627 0-12-5.373-12-12s12-5.373 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 12.955 4 4 12.955 4 24s8.955 20 20 20 20-8.955 20-20c0-2.641-.21-5.236-.611-7.743z"
    />
    <path
      fill="#FF3D00"
      d="M6.306 14.691l6.571 4.819C14.655 15.108 18.961 12 24 12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 16.318 4 9.656 8.337 6.306 14.691z"
    />
    <path
      fill="#4CAF50"
      d="M24 44c5.166 0 9.86-1.977 13.409-5.192l-6.19-5.238C29.211 35.091 26.715 36 24 36c-5.202 0-9.619-3.317-11.283-7.946l-6.522 5.025C9.505 39.556 16.227 44 24 44z"
    />
    <path
      fill="#1976D2"
      d="M43.611 20.083H42V20H24v8h11.303c-.792 2.237-2.231 4.166-4.087 5.571l6.19 5.238C42.022 35.026 44 30.038 44 24c0-2.641-.21-5.236-.611-7.743z"
    />
  </svg>
);

// --- TYPE DEFINITIONS ---

export interface Testimonial {
  avatarSrc?: string;
  initials?: string;
  name: string;
  handle: string;
  text: string;
}

export const DEFAULT_AUTH_TESTIMONIALS: Testimonial[] = [
  {
    initials: 'SC',
    name: 'Sarah Chen',
    handle: '@sarahdigital',
    text: 'Amazing platform! The WhatsApp automation and CRM flows are seamless and exactly what our team needed.',
  },
  {
    initials: 'MJ',
    name: 'Marcus Johnson',
    handle: '@marcustech',
    text: 'This service has transformed how we handle leads. Clean design, powerful workflows, and reliable delivery.',
  },
  {
    initials: 'DM',
    name: 'David Martinez',
    handle: '@davidcreates',
    text: "I've tried many CRM tools, but this one stands out. Intuitive, fast, and genuinely helpful for productivity.",
  },
];

interface SignInPageProps {
  title?: React.ReactNode;
  description?: React.ReactNode;
  heroImageSrc?: string;
  testimonials?: Testimonial[];
  onSignIn?: (event: React.FormEvent<HTMLFormElement>) => void;
  onGoogleSignIn?: () => void;
  onResetPassword?: () => void;
  onCreateAccount?: () => void;
  error?: string | null;
  warning?: string | null;
  loading?: boolean;
  email?: string;
  onEmailChange?: (value: string) => void;
  password?: string;
  onPasswordChange?: (value: string) => void;
  submitLabel?: string;
  loadingLabel?: string;
  emailLabel?: string;
  emailPlaceholder?: string;
  passwordLabel?: string;
  passwordPlaceholder?: string;
  forgotPasswordLabel?: string;
  noAccountLabel?: string;
  createAccountLabel?: string;
}

// --- SUB-COMPONENTS ---

export const GlassInputWrapper = ({ children }: { children: React.ReactNode }) => (
  <div className="rounded-[6px] border border-border bg-background transition-colors focus-within:border-foreground focus-within:ring-1 focus-within:ring-foreground/15">
    {children}
  </div>
);

export const GlassPasswordInput = ({
  name = 'password',
  placeholder = 'Enter your password',
  value,
  onChange,
  autoComplete,
  required,
}: {
  name?: string;
  placeholder?: string;
  value?: string;
  onChange?: (val: string) => void;
  autoComplete?: string;
  required?: boolean;
}) => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <GlassInputWrapper>
      <div className="relative">
        <input
          name={name}
          type={showPassword ? 'text' : 'password'}
          placeholder={placeholder}
          value={value}
          onChange={onChange ? (e) => onChange(e.target.value) : undefined}
          autoComplete={autoComplete}
          required={required}
          className="w-full rounded-[6px] bg-transparent px-3.5 py-2.5 pr-11 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
        />
        <button
          type="button"
          onClick={() => setShowPassword(!showPassword)}
          aria-label={showPassword ? 'Hide password' : 'Show password'}
          className="absolute inset-y-0 right-3 flex items-center"
        >
          {showPassword ? (
            <EyeOff className="h-4 w-4 text-muted-foreground transition-colors hover:text-foreground" />
          ) : (
            <Eye className="h-4 w-4 text-muted-foreground transition-colors hover:text-foreground" />
          )}
        </button>
      </div>
    </GlassInputWrapper>
  );
};

export const AuthSplitShell = ({
  title,
  description,
  children,
}: {
  title: React.ReactNode;
  description: React.ReactNode;
  heroImageSrc?: string;
  testimonials?: Testimonial[];
  children: React.ReactNode;
}) => {
  return (
    <div className="relative flex min-h-[100dvh] w-full flex-col items-center justify-center overflow-hidden bg-background px-4 py-12 text-foreground">
      {/* Architectural blueprint grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-50"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(120,120,128,0.07) 1px, transparent 1px), linear-gradient(to bottom, rgba(120,120,128,0.07) 1px, transparent 1px)',
          backgroundSize: '36px 36px',
        }}
      />

      {/* Ambient Iridescent Gradient Orb */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 select-none"
      >
        <img
          src="/images/iridescent-orb.webp"
          alt=""
          className="h-[660px] w-[660px] max-w-none object-contain opacity-50 blur-[1px] saturate-110 sm:h-[860px] sm:w-[860px] dark:opacity-40"
        />
      </div>

      {/* Centered Brand + Auth Card */}
      <div className="relative z-10 flex w-full max-w-[460px] flex-col items-center gap-6">
        <Link
          href="/"
          className="inline-flex items-center gap-2.5 [font-family:var(--font-serif),Georgia,serif] text-[24px] leading-none font-normal tracking-[-0.02em] text-foreground transition-opacity hover:opacity-80"
          aria-label="Parsona home"
        >
          <ParsonaLogoMark size={30} />
          <span className="leading-none">Parsona</span>
        </Link>

        <div className="w-full rounded-xl border border-border bg-card/95 p-6 shadow-[var(--shadow-card)] backdrop-blur-md sm:p-8">
          <div className="flex flex-col gap-5">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 font-mono text-[10px] font-medium tracking-[0.12em] uppercase text-muted-foreground">
                <span className="size-1.5 shrink-0 bg-[#2563EB]" aria-hidden="true" />
                <span>Parsona · Account</span>
              </div>
              <h1 className="[font-family:var(--font-serif),Georgia,serif] text-[30px] leading-[1.1] font-normal tracking-[-0.02em] text-foreground sm:text-[34px]">
                {title}
              </h1>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {description}
              </p>
            </div>
            {children}
          </div>
        </div>
      </div>
    </div>
  );
};

// --- MAIN COMPONENT ---

export const SignInPage: React.FC<SignInPageProps> = ({
  title = 'Welcome back',
  description = 'Access your account and continue your journey with us',
  onSignIn,
  onGoogleSignIn,
  onResetPassword,
  onCreateAccount,
  error,
  warning,
  loading = false,
  email,
  onEmailChange,
  password,
  onPasswordChange,
  submitLabel = 'Sign In',
  loadingLabel = 'Signing in...',
  emailLabel = 'Email Address',
  emailPlaceholder = 'Enter your email address',
  passwordLabel = 'Password',
  passwordPlaceholder = 'Enter your password',
  forgotPasswordLabel = 'Reset password',
  noAccountLabel = 'New to our platform?',
  createAccountLabel = 'Create Account',
}) => {
  return (
    <AuthSplitShell title={title} description={description}>
      <form className="space-y-4" onSubmit={onSignIn}>
        {warning && (
          <div className="rounded-[6px] border border-amber-500/30 bg-amber-500/10 px-3.5 py-2.5 text-sm text-amber-700 dark:text-amber-300">
            {warning}
          </div>
        )}
        {error && (
          <div className="rounded-[6px] border border-destructive/30 bg-destructive/10 px-3.5 py-2.5 text-sm text-destructive">
            {error}
          </div>
        )}

        <div className="space-y-1.5">
          <label className="text-xs font-medium text-muted-foreground">{emailLabel}</label>
          <GlassInputWrapper>
            <input
              name="email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={onEmailChange ? (e) => onEmailChange(e.target.value) : undefined}
              placeholder={emailPlaceholder}
              className="w-full rounded-[6px] bg-transparent px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
            />
          </GlassInputWrapper>
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-medium text-muted-foreground">{passwordLabel}</label>
          <GlassPasswordInput
            name="password"
            value={password}
            onChange={onPasswordChange}
            placeholder={passwordPlaceholder}
            autoComplete="current-password"
            required
          />
        </div>

        <div className="flex items-center justify-between text-xs sm:text-sm">
          <label className="flex cursor-pointer items-center gap-2">
            <input type="checkbox" name="rememberMe" className="custom-checkbox" />
            <span className="text-muted-foreground">Keep me signed in</span>
          </label>
          <a
            href="/forgot-password"
            onClick={(e) => {
              if (onResetPassword) {
                e.preventDefault();
                onResetPassword();
              }
            }}
            className="font-medium text-foreground transition-colors hover:underline"
          >
            {forgotPasswordLabel}
          </a>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="h-10 w-full rounded-[6px] bg-primary text-sm font-medium text-primary-foreground transition-colors hover:bg-primary-hover disabled:opacity-50"
        >
          {loading ? loadingLabel : submitLabel}
        </button>
      </form>

      {onGoogleSignIn && (
        <>
          <div className="relative flex items-center justify-center py-1">
            <span className="w-full border-t border-border" />
            <span className="absolute bg-card px-3 text-xs text-muted-foreground">
              Or continue with
            </span>
          </div>

          <button
            type="button"
            onClick={onGoogleSignIn}
            className="flex h-10 w-full items-center justify-center gap-2.5 rounded-[6px] border border-border bg-card text-sm font-medium text-foreground transition-colors hover:bg-muted"
          >
            <GoogleIcon />
            Continue with Google
          </button>
        </>
      )}

      <p className="text-center text-xs text-muted-foreground sm:text-sm">
        {noAccountLabel}{' '}
        <a
          href="/signup"
          onClick={(e) => {
            if (onCreateAccount) {
              e.preventDefault();
              onCreateAccount();
            }
          }}
          className="font-medium text-foreground transition-colors hover:underline"
        >
          {createAccountLabel}
        </a>
      </p>
    </AuthSplitShell>
  );
};
