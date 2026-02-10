'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import api from '@/lib/axios';

export default function SignupPage() {
    const router = useRouter();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [nickname, setNickname] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSignup = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            await api.post('/api/v1/auth/signup', {
                email,
                password,
                nickname
            });

            // Success: Redirect to login
            alert('회원가입이 완료되었습니다! 로그인해주세요.');
            router.push('/login');

        } catch (err: any) {
            console.error(err);
            if (err.response) {
                setError(err.response.data.detail || '회원가입 실패');
            } else {
                setError('서버와 연결할 수 없습니다.');
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex min-h-screen items-center justify-center bg-gray-900 text-white">
            <div className="w-full max-w-md p-8 space-y-6 bg-gray-800 rounded-xl shadow-2xl">
                <h1 className="text-3xl font-bold text-center text-primary">Chronos</h1>
                <p className="text-center text-gray-400">새로운 시간의 시작</p>

                {error && (
                    <div className="p-3 text-sm text-red-200 bg-red-900 rounded-md">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSignup} className="space-y-4">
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
                        <label className="block text-sm font-medium text-gray-300">닉네임</label>
                        <input
                            type="text"
                            value={nickname}
                            onChange={(e) => setNickname(e.target.value)}
                            className="w-full px-4 py-2 mt-1 bg-gray-700 border border-gray-600 rounded-md focus:ring-2 focus:ring-primary focus:outline-none"
                            placeholder="사용하실 이름을 입력하세요"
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
                        {loading ? '가입 처리 중...' : '회원가입 하기'}
                    </button>
                </form>

                <div className="text-center text-sm text-gray-400 mt-4">
                    이미 계정이 있으신가요?{' '}
                    <a href="/login" className="text-primary hover:underline">
                        로그인
                    </a>
                </div>
            </div>
        </div>
    );
}
