'use client';

export default function Skeleton({ className = '', style = {} }) {
  return (
    <div 
      className={`skeleton ${className}`} 
      style={{
        background: 'linear-gradient(90deg, rgba(34, 197, 94, 0.05) 25%, rgba(34, 197, 94, 0.1) 50%, rgba(34, 197, 94, 0.05) 75%)',
        backgroundSize: '200% 100%',
        animation: 'skeleton-loading 1.5s infinite linear',
        borderRadius: '0.5rem',
        ...style
      }}
    />
  );
}
