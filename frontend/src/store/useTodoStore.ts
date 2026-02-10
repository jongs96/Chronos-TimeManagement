import { create } from 'zustand';
import api from '@/lib/axios';

export interface Todo {
    id: string;
    title: string;
    description?: string;
    is_completed: boolean;
    created_at: string;
}

interface TodoState {
    todos: Todo[];
    loading: boolean;
    error: string | null;

    fetchTodos: () => Promise<void>;
    addTodo: (title: string, description?: string) => Promise<void>;
    toggleTodo: (id: string, is_completed: boolean) => Promise<void>;
    deleteTodo: (id: string) => Promise<void>;
}

export const useTodoStore = create<TodoState>((set, get) => ({
    todos: [],
    loading: false,
    error: null,

    fetchTodos: async () => {
        set({ loading: true, error: null });
        try {
            const res = await api.get('/api/v1/todos/');
            set({ todos: res.data, loading: false });
        } catch (err: any) {
            console.error(err);
            set({ error: 'Failed to fetch todos', loading: false });
        }
    },

    addTodo: async (title: string, description?: string) => {
        try {
            const res = await api.post('/api/v1/todos/', { title, description });
            set((state) => ({ todos: [...state.todos, res.data] }));
        } catch (err: any) {
            console.error(err);
            set({ error: 'Failed to add todo' });
        }
    },

    toggleTodo: async (id: string, is_completed: boolean) => {
        try {
            // Optimistic update
            set((state) => ({
                todos: state.todos.map((t) =>
                    t.id === id ? { ...t, is_completed } : t
                )
            }));

            await api.put(`/api/v1/todos/${id}`, { is_completed });
        } catch (err: any) {
            console.error(err);
            set({ error: 'Failed to update todo' });
            // Revert optimization would go here in a real app
            get().fetchTodos();
        }
    },

    deleteTodo: async (id: string) => {
        try {
            // Optimistic update
            set((state) => ({
                todos: state.todos.filter((t) => t.id !== id)
            }));

            await api.delete(`/api/v1/todos/${id}`);
        } catch (err: any) {
            console.error(err);
            set({ error: 'Failed to delete todo' });
            get().fetchTodos();
        }
    }
}));
