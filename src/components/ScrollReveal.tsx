import React from 'react';
import { useScrollReveal } from '../hooks';


interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'up' | 'down' | 'left' | 'right' | 'scale' | 'blur' | 'rotate';
  delay?: number;
  threshold?: number;
  as?: React.ElementType;
}

const variantClass: Record<string, string> = {
  up: 'reveal',
  down: 'reveal-down',
  left: 'reveal-left',
  right: 'reveal-right',
  scale: 'reveal-scale',
  blur: 'reveal-blur',
  rotate: 'reveal-rotate',
};

export const ScrollReveal: React.FC<ScrollRevealProps> = ({
  children,
  className = '',
  variant = 'up',
  delay = 0,
  threshold = 0.15,
  as: Component = 'div',
}) => {
  const { ref, isVisible } = useScrollReveal({ threshold });

  const delayClass = delay > 0 ? `delay-${delay}` : '';

  return (
    <Component
      ref={ref}
      className={`${variantClass[variant]} ${isVisible ? 'visible' : ''} ${delayClass} ${className}`}
      style={delay > 0 && !delayClass ? { transitionDelay: `${delay}ms`, animationDelay: `${delay}ms` } : undefined}
    >
      {children}
    </Component>
  );
};

