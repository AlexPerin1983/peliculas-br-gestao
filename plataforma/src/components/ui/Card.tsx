import { type ReactNode } from 'react';
import clsx from 'clsx';

interface CardProps {
    children: ReactNode;
    className?: string;
    noHover?: boolean;
}

export function Card({ children, className, noHover = false }: CardProps) {
    return (
        <div className={clsx(
            'brutal-card p-5',
            !noHover && 'transition-all hover:translate-[-2px_-2px] hover:shadow-[4px_4px_0_var(--color-brutal-black)]',
            className
        )}>
            {children}
        </div>
    );
}
