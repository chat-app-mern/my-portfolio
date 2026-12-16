import { useState } from 'react';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { adminLoginSchema } from 'components/validations/adminLogin.validation';

export default function AdminLogin({ onSuccess }) {
    const [showPassword, setShowPassword] = useState(false);
    const [serverError, setServerError] = useState('');

    const {
        register,
        handleSubmit,
        setError,
        formState: { errors, isSubmitting },
    } = useForm({
        resolver: zodResolver(adminLoginSchema),
        mode: 'onSubmit',
        reValidateMode: 'onChange',
        defaultValues: {
            username: '',
            password: '',
        },
    });

    const onSubmit = async (data) => {
        setServerError('');

        try {
            const res = await fetch('/api/admin/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data),
            });
            const result = await res.json();

            if (!res.ok || !result.success) {
                if (result.errors && typeof result.errors === 'object') {
                    Object.entries(result.errors).forEach(([field, msg]) => {
                        if (['username', 'password'].includes(field)) {
                            setError(field, {
                                type: 'server',
                                message: msg,
                            });
                        }
                    });
                }
                setServerError(
                    result.message || 'Invalid username or password.',
                );
                return;
            }

            onSuccess(result.user?.username || data.username);
        } catch {
            setServerError('Unable to reach server. Please try again.');
        }
    };

    return (
        <div className="min-h-screen bg-black bg-grid-pattern flex items-center justify-center p-4 relative">
            <div className="pointer-events-none absolute top-1/3 left-1/2 -translate-x-1/2 w-80 h-80 bg-primary/15 rounded-full blur-[120px]" />
            <div className="relative w-full max-w-md bg-[#161616] border border-white/15 rounded-3xl p-6 sm:p-8 shadow-2xl">
                <div className="flex items-center justify-between pb-6 border-b border-white/10">
                    <div className="flex items-center gap-3">
                        <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-primary/15 border border-primary/40 text-primary font-black text-xl">
                            MS
                        </span>
                        <div>
                            <h1 className="text-xl font-black text-white">
                                Portfolio Admin
                            </h1>
                            <p className="text-xs text-grey">
                                Authorized access only
                            </p>
                        </div>
                    </div>
                    <Link
                        href="/"
                        className="text-xs font-bold text-grey hover:text-primary transition-colors"
                    >
                        ← Site
                    </Link>
                </div>

                <form
                    onSubmit={handleSubmit(onSubmit)}
                    noValidate
                    className="pt-6 space-y-5"
                >
                    {serverError && (
                        <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/40 text-red-400 text-sm font-medium">
                            {serverError}
                        </div>
                    )}

                    <div>
                        <label
                            htmlFor="admin-username"
                            className="block text-xs font-bold uppercase tracking-wider text-lightGrey mb-2"
                        >
                            Username <span className="text-primary">*</span>
                        </label>
                        <input
                            id="admin-username"
                            type="text"
                            autoComplete="username"
                            placeholder="Enter username"
                            disabled={isSubmitting}
                            className={`form-control ${
                                errors.username
                                    ? 'border-red-500 focus:border-red-500'
                                    : ''
                            }`}
                            {...register('username')}
                        />
                        {errors.username && (
                            <p className="text-red-500 text-xs sm:text-sm mt-1.5 font-medium">
                                {errors.username.message}
                            </p>
                        )}
                    </div>

                    <div>
                        <label
                            htmlFor="admin-password"
                            className="block text-xs font-bold uppercase tracking-wider text-lightGrey mb-2"
                        >
                            Password <span className="text-primary">*</span>
                        </label>
                        <div className="relative">
                            <input
                                id="admin-password"
                                type={showPassword ? 'text' : 'password'}
                                autoComplete="current-password"
                                placeholder="Enter password"
                                disabled={isSubmitting}
                                className={`form-control pr-16 ${
                                    errors.password
                                        ? 'border-red-500 focus:border-red-500'
                                        : ''
                                }`}
                                {...register('password')}
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword((prev) => !prev)}
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-grey hover:text-white cursor-pointer"
                            >
                                {showPassword ? 'Hide' : 'Show'}
                            </button>
                        </div>
                        {errors.password && (
                            <p className="text-red-500 text-xs sm:text-sm mt-1.5 font-medium">
                                {errors.password.message}
                            </p>
                        )}
                    </div>

                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className="btn primary w-full"
                    >
                        {isSubmitting ? 'Signing in...' : 'Sign In to CMS'}
                    </button>
                </form>
            </div>
        </div>
    );
}
