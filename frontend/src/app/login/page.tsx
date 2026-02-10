'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import api from '@/lib/axios';
import { useStore } from '@/store/useStore';

export default function LoginPage() {
    const router = useRouter();
    const setAuth = useStore((state) => state.setAuth);

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            // 1. Login Request
            const res = await api.post('/api/v1/auth/login', { email, password });
            const { access_token, token_type } = res.data;

            // 2. Fetch User Profile (Mocking user data for MVP Phase 1 as /me endpoint is not yet ready)
            // In Phase 1.5, we will implement /me endpoint. For now, we store email.
            const user = {
                id: 'temp-id',
                email: email,
                point_balance: 0
            };

            // 3. Update Store & Redirect
            setAuth(user, access_token);
            router.push('/dashboard');

        } catch (err: any) {
            console.error(err);
            if (err.response) {
                setError(err.response.data.detail || 'Login failed');
            } else {
                setError('Network error. Is the backend running?');
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex min-h-screen items-center justify-center bg-gray-900 text-white">
            <div className="w-full max-w-md p-8 space-y-6 bg-gray-800 rounded-xl shadow-2xl">
                <h1 className="text-3xl font-bold text-center text-primary">Chronos</h1>
                <p className="text-center text-gray-400">시간은 유일한 화폐입니다.</p>

                {error && (
                    <div className="p-3 text-sm text-red-200 bg-red-900 rounded-md">
                        {error}
                    </div>
                )}

                <form onSubmit={handleLogin} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-300">이메일</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            className="w-full px-4 py-2 mt-1 bg-gray-700 border border-gray-600 rounded-md focus:ring-2 focus:ring-primary focus:outline-none"
                            placeholder="you@example.com"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-300">비밀번호</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            className="w-full px-4 py-2 mt-1 bg-gray-700 border border-gray-600 rounded-md focus:ring-2 focus:ring-primary focus:outline-none"
                            placeholder="••••••••"
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full py-2 font-bold text-white transition bg-primary rounded-md hover:bg-indigo-600 disabled:opacity-50"
                    >
                        {loading ? '로그인 중...' : 'Chronos 입장하기'}
                    </button>
                </form>

                <div className="text-center text-sm text-gray-400 mt-4">
                    계정이 없으신가요?{' '}
                    <a href="/signup" className="text-primary hover:underline">
                        회원가입
                    </a>
                </div>
            </div>
        </div>
    );
}
