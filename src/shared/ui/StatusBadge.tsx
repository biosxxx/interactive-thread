import type { HTMLAttributes } from 'react';
import { cn } from '../lib/cn';
import type { CompatibilityLevel } from '@/entities/thread-config/model/types';

const toneClass: Record<CompatibilityLevel, string> = {
  ok: 'border-signal-ok/40 bg-signal-ok/15 text-signal-ok',
  caution: 'border-signal-caution/40 bg-signal-caution/15 text-signal-caution',
  no: 'border-signal-no/40 bg-signal-no/15 text-signal-no',
};

type StatusBadgeProps = HTMLAttributes<HTMLSpanElement> & {
  level: CompatibilityLevel;
  label: string;
};

export const StatusBadge = ({ level, label, className, ...props }: StatusBadgeProps) => (
  <span
    {...props}
    className={cn(
      'inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em]',
      toneClass[level],
      className,
    )}
  >
    {label}
  </span>
);
