'use client';

import { useStore } from '@/store/useStore';
import AuthGuard from '@/components/auth/AuthGuard';
import { useRouter } from 'next/navigation';

import TodoInput from '@/components/todo/TodoInput';
import TodoList from '@/components/todo/TodoList';

export default function DashboardPage() {
    const user = useStore((state) => state.user);
    const logout = useStore((state) => state.logout);
    const router = useRouter();

    const handleLogout = () => {
        logout();
        router.push('/login');
    };

    return (
        <AuthGuard>
            <div className="min-h-screen bg-gray-900 text-white">
                <header className="p-4 border-b border-gray-800 flex justify-between items-center">
                    <h1 className="text-xl font-bold text-primary">Chronos</h1>
                    <div className="flex items-center gap-4">
                        <span className="text-gray-400">환영합니다, {user?.email}님</span>
                        <button
                            onClick={handleLogout}
                            className="px-3 py-1 text-sm bg-gray-800 hover:bg-red-900 text-red-400 rounded transition"
                        >
                            로그아웃
                        </button>
                    </div>
                </header>

                <main className="p-8">
                    <div className="max-w-6xl mx-auto">
                        <h2 className="text-2xl font-bold mb-4">실행 대시보드</h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {/* Todo List Card */}
                            <div className="p-6 bg-gray-800 rounded-lg border border-gray-700 md:col-span-2">
                                <h3 className="text-lg font-semibold text-secondary mb-3">오늘의 목표</h3>
                                <TodoInput />
                                <TodoList />
                            </div>

                            {/* Stats / Other Cards */}
                            <div className="space-y-6">
                                <div className="p-6 bg-gray-800 rounded-lg border border-gray-700">
                                    <h3 className="text-lg font-semibold text-blue-400">다음 행동 (Next Action)</h3>
                                    <p className="mt-2 text-gray-400">AI와 함께 하루를 계획해보세요.</p>
                                </div>
                                <div className="p-6 bg-gray-800 rounded-lg border border-gray-700">
                                    <h3 className="text-lg font-semibold text-purple-400">바이오 리듬</h3>
                                    <p className="mt-2 text-gray-400">상태: 최상의 컨디션</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </main>
            </div>
        </AuthGuard>
    );
}
