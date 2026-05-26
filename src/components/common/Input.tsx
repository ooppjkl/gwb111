import { cn } from '@/utils/cn';
import type { ReactNode } from 'react';

interface InputProps {
  type?: 'text' | 'password' | 'tel';
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;
  className?: string;
  prefix?: ReactNode;
  suffix?: ReactNode;
}

export function Input({
  type = 'text',
  placeholder,
  value,
  onChange,
  className = '',
  prefix,
  suffix,
}: InputProps) {
  return (
    <div className={cn('relative flex items-center', className)}>
      {prefix && <span className="absolute left-3 text-gray-400">{prefix}</span>}
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        className={cn(
          'w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-gray-800 placeholder-gray-400 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all duration-200',
          prefix && 'pl-10',
          suffix && 'pr-10'
        )}
      />
      {suffix && <span className="absolute right-3 text-gray-400">{suffix}</span>}
    </div>
  );
}