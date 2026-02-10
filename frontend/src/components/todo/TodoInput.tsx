'use client';

import { useState } from 'react';
import { useTodoStore } from '@/store/useTodoStore';

export default function TodoInput() {
    const [title, setTitle] = useState('');
    const addTodo = useTodoStore((state) => state.addTodo);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!title.trim()) return;

        setIsSubmitting(true);
        await addTodo(title);
        setTitle('');
        setIsSubmitting(false);
    };

    return (
        <form onSubmit={handleSubmit} className="flex gap-2">
            <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="새로운 할 일을 입력하세요..."
                className="flex-1 px-4 py-2 bg-gray-700 border border-gray-600 rounded-md focus:ring-2 focus:ring-primary focus:outline-none text-white placeholder-gray-400"
            />
            <button
                type="submit"
                disabled={isSubmitting || !title.trim()}
                className="px-4 py-2 bg-primary text-white font-bold rounded-md hover:bg-indigo-600 disabled:opacity-50 disabled:cursor-not-allowed transition"
            >
                추가
            </button>
        </form>
    );
}
