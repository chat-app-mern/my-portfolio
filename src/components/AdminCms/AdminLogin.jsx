import { useState } from 'react';
import Link from 'next/link';

export default function AdminLogin({ onSuccess }) {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const res = await fetch('/api/admin/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username, password }),
            });
            const result = await res.json();

            if (!res.ok || !result.success) {
                setError(result.message || 'Invalid credentials');
                setLoading(false);
                return;
            }

            onSuccess(result.user?.username || username);
        } catch {
            setError('Unable to reach server. Please try again.');
            setLoading(false);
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

                <form onSubmit={handleSubmit} className="pt-6 space-y-5">
                    {error && (
                        <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/40 text-red-400 text-sm font-medium">
                            {error}
                        </div>
                    )}

                    <div>
                        <label
                            htmlFor="admin-username"
                            className="block text-xs font-bold uppercase tracking-wider text-lightGrey mb-2"
                        >
                            Username
                        </label>
                        <input
                            id="admin-username"
                            type="text"
                            autoComplete="username"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            placeholder="Enter username"
                            required
                            className="form-control"
                        />
                    </div>

                    <div>
                        <label
                            htmlFor="admin-password"
                            className="block text-xs font-bold uppercase tracking-wider text-lightGrey mb-2"
                        >
                            Password
                        </label>
                        <div className="relative">
                            <input
                                id="admin-password"
                                type={showPassword ? 'text' : 'password'}
                                autoComplete="current-password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="Enter password"
                                required
                                className="form-control pr-16"
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword((prev) => !prev)}
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-grey hover:text-white cursor-pointer"
                            >
                                {showPassword ? 'Hide' : 'Show'}
                            </button>
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="btn primary w-full"
                    >
                        {loading ? 'Signing in...' : 'Sign In to CMS'}
                    </button>
                </form>
            </div>
        </div>
    );
}
