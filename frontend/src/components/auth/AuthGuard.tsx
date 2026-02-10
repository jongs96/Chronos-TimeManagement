'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useStore } from '@/store/useStore';

export default function AuthGuard({ children }: { children: React.ReactNode }) {
    const router = useRouter();
    const token = useStore((state) => state.token);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    useEffect(() => {
        if (mounted && !token) {
            router.push('/login');
        }
    }, [token, mounted, router]);

    // Don't render anything until client-side hydration is complete
    if (!mounted) {
        return null;
    }

    // If no token, return null (will redirect)
    if (!token) {
        return null;
    }

    return <>{children}</>;
}
