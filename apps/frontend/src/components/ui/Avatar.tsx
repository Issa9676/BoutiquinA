import React from 'react';

interface AvatarProps {
  initials: string;
  name?: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const sizeClasses = {
  sm: 'w-7 h-7 text-xs',
  md: 'w-9 h-9 text-sm font-semibold',
  lg: 'w-11 h-11 text-base font-bold',
};

export const Avatar: React.FC<AvatarProps> = ({
  initials,
  name,
  size = 'md',
  className = '',
}) => {
  return (
    <div
      title={name || initials}
      className={`inline-flex items-center justify-center rounded-full bg-blue-600 text-white shadow-sm ring-2 ring-white select-none ${sizeClasses[size]} ${className}`}
    >
      {initials}
    </div>
  );
};
