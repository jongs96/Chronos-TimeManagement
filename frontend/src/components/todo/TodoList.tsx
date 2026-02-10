'use client';

import { useEffect } from 'react';
import { useTodoStore } from '@/store/useTodoStore';
import TodoItem from './TodoItem';

export default function TodoList() {
    const todos = useTodoStore((state) => state.todos);
    const loading = useTodoStore((state) => state.loading);
    const error = useTodoStore((state) => state.error);
    const fetchTodos = useTodoStore((state) => state.fetchTodos);

    useEffect(() => {
        fetchTodos();
    }, [fetchTodos]);

    if (loading && todos.length === 0) {
        return <div className="text-gray-400 py-4 text-center">Loading tasks...</div>;
    }

    if (error) {
        return <div className="text-red-400 py-4 text-center">{error}</div>;
    }

    if (todos.length === 0) {
        return <div className="text-gray-500 py-10 text-center">할 일이 없습니다. 새로운 목표를 추가해보세요!</div>;
    }

    return (
        <div className="space-y-3 mt-4">
            {todos.map((todo) => (
                <TodoItem key={todo.id} todo={todo} />
            ))}
        </div>
    );
}
