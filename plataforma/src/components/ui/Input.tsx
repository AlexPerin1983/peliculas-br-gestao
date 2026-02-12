import { type InputHTMLAttributes, forwardRef } from 'react';
import clsx from 'clsx';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    error?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
    ({ label, error, className, id, ...props }, ref) => {
        const inputId = id || label?.toLowerCase().replace(/\s/g, '-');
        return (
            <div>
                {label && (
                    <label htmlFor={inputId} className="brutal-label mb-1">
                        {label}
                    </label>
                )}
                <input
                    ref={ref}
                    id={inputId}
                    className={clsx(
                        'brutal-input transition-all',
                        error && 'border-red-500 focus:border-red-500 bg-red-50',
                        className
                    )}
                    {...props}
                />
                {error && (
                    <span className="text-[10px] font-black uppercase text-red-500 mt-1 block tracking-wider animate-slide-up">
                        {error}
                    </span>
                )}
            </div>
        );
    }
);

Input.displayName = 'Input';
