import { ReactNode, ButtonHTMLAttributes } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  className?: string;
}

export function PrimaryButton({ children, className = '', ...props }: ButtonProps) {
  return (
    <button
      className={`inline-flex items-center justify-center rounded-full bg-ink px-6 py-3.5 text-sm font-medium uppercase tracking-[0.1em] text-white shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:bg-charcoal hover:shadow-lg disabled:opacity-50 disabled:hover:translate-y-0 ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

export function SecondaryButton({ children, className = '', ...props }: ButtonProps) {
  return (
    <button
      className={`inline-flex items-center justify-center rounded-full bg-white px-6 py-3.5 text-sm font-medium uppercase tracking-[0.1em] text-ink shadow-sm ring-1 ring-inset ring-blush-200 transition-all duration-300 hover:-translate-y-0.5 hover:bg-blush-50 hover:ring-blush-300 disabled:opacity-50 disabled:hover:translate-y-0 ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}