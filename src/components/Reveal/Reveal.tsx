import type { ReactNode, ElementType } from 'react';
import { useScrollReveal } from '../../hooks/useScrollReveal';

interface RevealProps {
  children: ReactNode;
  as?: ElementType;
  delay?: number;
  className?: string;
}

export default function Reveal({ children, as: Tag = 'div', delay = 0, className }: RevealProps) {
  const ref = useScrollReveal<HTMLElement>();
  return (
    <Tag
      ref={ref}
      className={`oa-reveal${className ? ` ${className}` : ''}`}
      style={delay ? ({ '--oa-reveal-delay': `${delay}ms` } as React.CSSProperties) : undefined}
    >
      {children}
    </Tag>
  );
}
