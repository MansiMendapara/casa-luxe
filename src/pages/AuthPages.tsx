import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useStore } from '@/store/useStore';
import { isSupabaseConfigured, supabase } from '@/lib/supabase';
import { DemoNoticeBanner } from '@/components/common/DemoNoticeBanner';
import { usePageMeta } from '@/utils/seo';

const authSchema = z.object({
  name: z.string().optional(),
  email: z.string().email('Enter a valid email address.'),
  password: z.string().optional(),
});

type AuthValues = z.infer<typeof authSchema>;

export function LoginPage() {
  usePageMeta({
    title: 'Client Sign In',
    description: 'Sign in to your CASA LUXE demonstration customer account.',
    canonicalPath: '/login',
    noIndex: true,
  });

  const navigate = useNavigate();
  const signInDemo = useStore((s) => s.signInDemo);
  const [forgotMode, setForgotMode] = useState(false);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<AuthValues>({
    resolver: zodResolver(authSchema),
    defaultValues: { email: 'demo.customer@casaluxe.example' },
  });

  const onSubmit = async (values: AuthValues) => {
    setStatusMsg(null);
    if (forgotMode) {
      if (isSupabaseConfigured && supabase) {
        await supabase.auth.resetPasswordForEmail(values.email);
      }
      setStatusMsg(`Demonstration password reset guidance prepared for ${values.email}.`);
      return;
    }

    if (isSupabaseConfigured && supabase && values.password) {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: values.email,
        password: values.password,
      });
      if (error) {
        setStatusMsg(error.message);
        return;
      }
      signInDemo({
        name: data.user?.user_metadata?.full_name || values.email.split('@')[0],
        email: values.email,
        role: 'customer',
      });
      navigate('/account');
      return;
    }

    signInDemo({
      name: values.email.split('@')[0] || 'Guest Client',
      email: values.email,
      role: 'customer',
    });
    navigate('/account');
  };

  return (
    <div className="luxury-container max-w-md py-14">
      <div className="border border-sand bg-white p-8">
        <p className="editorial-kicker">Client Portal</p>
        <h1 className="mt-2 font-serif text-3xl text-charcoal">
          {forgotMode ? 'Reset Password' : 'Welcome Back'}
        </h1>

        <DemoNoticeBanner
          className="mt-4"
          message={
            isSupabaseConfigured
              ? 'Connected to Supabase Authentication.'
              : 'Demonstration Account Mode — no real passwords are collected or persisted.'
          }
        />

        <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-6 space-y-4">
          <div>
            <label htmlFor="login-email" className="mb-1.5 block text-xs font-medium">
              Email Address
            </label>
            <input
              id="login-email"
              type="email"
              {...register('email')}
              className="w-full border border-sand px-3.5 py-2.5 text-sm focus:border-olive focus:outline-none"
            />
            {errors.email && (
              <p className="mt-1 text-xs text-destructive">{errors.email.message}</p>
            )}
          </div>

          {!forgotMode && isSupabaseConfigured && (
            <div>
              <label htmlFor="login-pass" className="mb-1.5 block text-xs font-medium">
                Password
              </label>
              <input
                id="login-pass"
                type="password"
                {...register('password')}
                className="w-full border border-sand px-3.5 py-2.5 text-sm focus:border-olive focus:outline-none"
              />
            </div>
          )}

          {statusMsg && <p className="text-xs text-olive">{statusMsg}</p>}

          <button type="submit" className="btn-luxury-primary w-full">
            {forgotMode
              ? 'Send Reset Link (Demo)'
              : isSupabaseConfigured
                ? 'Sign In'
                : 'Enter Demo Client Account'}
          </button>
        </form>

        <div className="mt-5 flex items-center justify-between text-xs text-charcoal/70">
          <button
            type="button"
            onClick={() => {
              setForgotMode((m) => !m);
              setStatusMsg(null);
            }}
            className="underline underline-offset-4 hover:text-olive"
          >
            {forgotMode ? 'Back to Sign In' : 'Forgot password?'}
          </button>
          <Link to="/register" className="underline underline-offset-4 hover:text-olive">
            Create Account
          </Link>
        </div>
      </div>
    </div>
  );
}

export function RegisterPage() {
  usePageMeta({
    title: 'Create Account',
    description: 'Create a CASA LUXE demonstration client profile.',
    canonicalPath: '/register',
    noIndex: true,
  });

  const navigate = useNavigate();
  const signInDemo = useStore((s) => s.signInDemo);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const regSchema = z.object({
    name: z.string().min(2, 'Enter your name.'),
    email: z.string().email('Enter a valid email address.'),
    password: z.string().optional(),
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<z.infer<typeof regSchema>>({
    resolver: zodResolver(regSchema),
  });

  const onSubmit = async (values: z.infer<typeof regSchema>) => {
    setErrorMsg(null);
    if (isSupabaseConfigured && supabase && values.password) {
      const { error } = await supabase.auth.signUp({
        email: values.email,
        password: values.password,
        options: { data: { full_name: values.name } },
      });
      if (error) {
        setErrorMsg(error.message);
        return;
      }
    }

    signInDemo({ name: values.name, email: values.email, role: 'customer' });
    navigate('/account');
  };

  return (
    <div className="luxury-container max-w-md py-14">
      <div className="border border-sand bg-white p-8">
        <p className="editorial-kicker">Client Registration</p>
        <h1 className="mt-2 font-serif text-3xl text-charcoal">Create Profile</h1>

        <DemoNoticeBanner
          className="mt-4"
          message={
            isSupabaseConfigured
              ? 'Creates a Supabase Auth user account.'
              : 'Demonstration registration — creates a local preview profile without storing passwords.'
          }
        />

        <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-6 space-y-4">
          <div>
            <label htmlFor="reg-name" className="mb-1.5 block text-xs font-medium">
              Full Name
            </label>
            <input
              id="reg-name"
              type="text"
              {...register('name')}
              placeholder="e.g. Riya Patel"
              className="w-full border border-sand px-3.5 py-2.5 text-sm focus:border-olive focus:outline-none"
            />
            {errors.name && <p className="mt-1 text-xs text-destructive">{errors.name.message}</p>}
          </div>

          <div>
            <label htmlFor="reg-email" className="mb-1.5 block text-xs font-medium">
              Email Address
            </label>
            <input
              id="reg-email"
              type="email"
              {...register('email')}
              placeholder="riya@example.com"
              className="w-full border border-sand px-3.5 py-2.5 text-sm focus:border-olive focus:outline-none"
            />
            {errors.email && (
              <p className="mt-1 text-xs text-destructive">{errors.email.message}</p>
            )}
          </div>

          {isSupabaseConfigured && (
            <div>
              <label htmlFor="reg-pass" className="mb-1.5 block text-xs font-medium">
                Password
              </label>
              <input
                id="reg-pass"
                type="password"
                {...register('password')}
                className="w-full border border-sand px-3.5 py-2.5 text-sm focus:border-olive focus:outline-none"
              />
            </div>
          )}

          {errorMsg && <p className="text-xs text-destructive">{errorMsg}</p>}

          <button type="submit" className="btn-luxury-primary w-full">
            Create Demo Profile
          </button>
        </form>

        <p className="mt-5 text-center text-xs text-charcoal/70">
          Already registered?{' '}
          <Link to="/login" className="underline underline-offset-4 hover:text-olive">
            Sign In
          </Link>
        </p>
      </div>
    </div>
  );
}
