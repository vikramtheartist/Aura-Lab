import React, { useRef } from 'react';
import { Link } from 'react-router-dom';

interface RippleButtonProps {
  children: React.ReactNode;
  className?: string;
  to?: string;
  href?: string;
  onClick?: (e: React.MouseEvent) => void;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  external?: boolean;
  magnetic?: boolean;
}

export const RippleButton: React.FC<RippleButtonProps> = ({
  children,
  className = 'btn btn-white',
  to,
  href,
  onClick,
  type = 'button',
  disabled = false,
  external = false,
  magnetic = true,
}) => {
  const ref = useRef<HTMLElement | null>(null);

  const setOrigin = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    el.style.setProperty('--left', `${x}px`);
    el.style.setProperty('--top', `${y}px`);
  };

  const commonProps = {
    ref: ref as React.RefObject<never>,
    className: `${className}`,
    onMouseEnter: setOrigin,
    onMouseLeave: setOrigin,
    onClick,
    ...(magnetic ? { 'data-magnetic': '' } : {}),
  };

  if (to) {
    return (
      <Link to={to} {...commonProps}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a
        href={href}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        {...commonProps}
      >
        {children}
      </a>
    );
  }

  return (
    <button type={type} disabled={disabled} {...commonProps}>
      {children}
    </button>
  );
};
