import { type ReactNode } from 'react';
import clsx from 'clsx';

interface BadgeProps {
    children: ReactNode;
    variant?: 'default' | 'success' | 'warning' | 'danger' | 'info' | 'accent' | 'neutral';
    className?: string;
}

export function Badge({ children, variant = 'default', className }: BadgeProps) {
    const variants = {
        default: 'text-brutal-gray-900 bg-white border-brutal-gray-900',
        success: 'text-brutal-success bg-white border-brutal-success',
        warning: 'text-brutal-warning bg-white border-brutal-warning',
        danger: 'text-brutal-danger bg-white border-brutal-danger',
        info: 'text-brutal-info bg-white border-brutal-info',
        accent: 'text-white bg-brutal-accent border-brutal-gray-900',
        neutral: 'text-gray-500 bg-gray-100 border-gray-300',
    };

    return (
        <span className={clsx('brutal-badge', variants[variant], className)}>
            {children}
        </span>
    );
}
