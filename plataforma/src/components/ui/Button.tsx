import { type ReactNode, type ButtonHTMLAttributes } from 'react';
import clsx from 'clsx';

type Variant = 'default' | 'primary' | 'danger' | 'ghost' | 'success';
type Size = 'sm' | 'md';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: Variant;
    size?: Size;
    children: ReactNode;
}

export function Button({
    variant = 'default',
    size = 'md',
    className,
    children,
    ...props
}: ButtonProps) {
    return (
        <button
            className={clsx(
                'brutal-btn',
                variant === 'primary' && 'brutal-btn-primary',
                variant === 'danger' && 'brutal-btn-danger',
                variant === 'success' && 'bg-emerald-500 border-brutal-black text-white hover:bg-emerald-600 shadow-[4px_4px_0_var(--color-brutal-black)]',
                variant === 'ghost' && 'border-transparent shadow-none hover:bg-brutal-gray-100 hover:transform-none hover:shadow-none',
                size === 'sm' && 'brutal-btn-sm',
                className
            )}
            {...props}
        >
            {children}
        </button>
    );
}
