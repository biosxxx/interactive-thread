import type { PropsWithChildren, ReactNode } from 'react';
import { cn } from '../lib/cn';

type PanelProps = PropsWithChildren<{
  title?: ReactNode;
  description?: ReactNode;
  actions?: ReactNode;
  className?: string;
  contentClassName?: string;
}>;

export const Panel = ({
  title,
  description,
  actions,
  className,
  contentClassName,
  children,
}: PanelProps) => (
  <section
    className={cn(
      'rounded-3xl border border-white/10 bg-white/6 shadow-panel backdrop-blur',
      className,
    )}
  >
    {(title || description || actions) && (
      <div className="flex items-start justify-between gap-4 border-b border-white/10 px-5 py-4">
        <div>
          {title ? <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-metal-100">{title}</h2> : null}
          {description ? <p className="mt-2 text-sm leading-6 text-metal-300">{description}</p> : null}
        </div>
        {actions}
      </div>
    )}
    <div className={cn('px-5 py-4', contentClassName)}>{children}</div>
  </section>
);
