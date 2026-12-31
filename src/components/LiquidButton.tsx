import { useRef, useState, type ButtonHTMLAttributes, type MouseEvent } from 'react';

export interface LiquidButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  ativo?: boolean;
  larguraToda?: boolean;
  menuLateral?: boolean;
  pequeno?: boolean;
  linhaLista?: boolean;
}

interface Ripple {
  id: number;
  x: number;
  y: number;
  size: number;
}

export function LiquidButton({
  ativo = false,
  larguraToda = false,
  menuLateral = false,
  pequeno = false,
  linhaLista = false,
  className = '',
  type = 'button',
  onClick,
  children,
  ...rest
}: LiquidButtonProps) {
  const [ripples, setRipples] = useState<Ripple[]>([]);
  const nextId = useRef(0);

  function handleClick(e: MouseEvent<HTMLButtonElement>) {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!prefersReduced) {
      const rect = e.currentTarget.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height) * 2;
      const x = e.clientX ? e.clientX - rect.left : rect.width / 2;
      const y = e.clientY ? e.clientY - rect.top : rect.height / 2;
      const id = ++nextId.current;
      setRipples((prev) => [...prev, { id, x, y, size }]);
      window.setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.id !== id));
      }, 620);
    }

    onClick?.(e);
  }

  const classes = [
    'liquid-btn',
    ativo ? 'ativo' : '',
    larguraToda ? 'largura-toda' : '',
    menuLateral ? 'menu-lateral' : '',
    pequeno ? 'pequeno' : '',
    linhaLista ? 'linha-lista' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button type={type} className={classes} onClick={handleClick} {...rest}>
      <span className="relative z-10 inline-flex items-center gap-2 w-full justify-inherit">
        {children}
      </span>
      {ripples.map((r) => (
        <span
          key={r.id}
          className="liquid-ripple"
          style={{
            left: `${r.x}px`,
            top: `${r.y}px`,
            width: `${r.size}px`,
            height: `${r.size}px`,
          }}
          aria-hidden="true"
        />
      ))}
    </button>
  );
}
