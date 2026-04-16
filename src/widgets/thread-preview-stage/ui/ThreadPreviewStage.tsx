import type { LocaleDictionary } from '@/entities/i18n/lib/types';
import type { PreviewMode, PreviewModel } from '@/entities/thread-config/model/types';
import { Panel } from '@/shared/ui/Panel';
import { cn } from '@/shared/lib/cn';

type ThreadPreviewStageProps = {
  dict: LocaleDictionary;
  model: PreviewModel;
  previewMode: PreviewMode;
  onChangeMode: (mode: PreviewMode) => void;
};

const toneClass = {
  ok: 'border-signal-ok/55 bg-signal-ok/18 text-signal-ok',
  caution: 'border-signal-caution/55 bg-signal-caution/18 text-signal-caution',
  no: 'border-signal-no/55 bg-signal-no/18 text-signal-no',
  info: 'border-signal-info/55 bg-signal-info/18 text-signal-info',
};

const buildSaw = (
  startX: number,
  endX: number,
  centerY: number,
  baseRadius: number,
  tipRadius: number,
  toothCount: number,
  isInternal = false,
) => {
  const points: string[] = [];
  const step = (endX - startX) / toothCount;

  points.push(`${startX},${centerY - baseRadius}`);

  for (let index = 0; index < toothCount; index += 1) {
    const progress = index / Math.max(toothCount - 1, 1);
    const radius = baseRadius - (baseRadius - tipRadius) * progress;
    const x0 = startX + index * step;
    const x1 = x0 + step / 2;
    const x2 = x0 + step;
    const outer = centerY - radius;
    const inner = centerY - radius + (isInternal ? -6 : 6);

    points.push(`${x1},${inner}`);
    points.push(`${x2},${outer}`);
  }

  points.push(`${endX},${centerY + tipRadius}`);

  for (let index = toothCount - 1; index >= 0; index -= 1) {
    const progress = index / Math.max(toothCount - 1, 1);
    const radius = baseRadius - (baseRadius - tipRadius) * progress;
    const x0 = startX + index * step;
    const x1 = x0 + step / 2;
    const x2 = x0 + step;
    const outer = centerY + radius;
    const inner = centerY + radius - (isInternal ? -6 : 6);

    points.push(`${x2},${outer}`);
    points.push(`${x1},${inner}`);
  }

  points.push(`${startX},${centerY + baseRadius}`);
  return points.join(' ');
};

const PreviewSvg = ({ dict, model, mode }: { dict: LocaleDictionary; model: PreviewModel; mode: PreviewMode }) => {
  const centerY = 150;
  const maleRadius = 34 * model.male.sizeScale;
  const maleTipRadius = model.male.form === 'tapered' ? maleRadius - 10 : maleRadius;
  const femaleRadius = 42 * model.female.sizeScale;
  const femaleTipRadius = model.female.form === 'tapered' ? femaleRadius - 10 : femaleRadius;
  const maleBody = buildSaw(70, 250, centerY, maleRadius, maleTipRadius, model.male.threadPitch);
  const femaleCavity = buildSaw(220, 400, centerY, femaleTipRadius, femaleRadius, model.female.threadPitch, true);

  return (
    <svg viewBox="0 0 470 300" className="h-full w-full" role="img" aria-label={dict.preview.title}>
      <defs>
        <linearGradient id="maleFill" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#6d85a9" stopOpacity="0.92" />
          <stop offset="100%" stopColor="#30465f" stopOpacity="0.96" />
        </linearGradient>
        <linearGradient id="femaleFill" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#f1eee6" stopOpacity="0.96" />
          <stop offset="100%" stopColor="#9c9486" stopOpacity="0.9" />
        </linearGradient>
        <pattern id="dangerStripe" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
          <rect width="8" height="8" fill="rgba(255,116,116,0.16)" />
          <rect width="3" height="8" fill="rgba(255,116,116,0.34)" />
        </pattern>
      </defs>

      <rect x="12" y="12" width="446" height="276" rx="18" fill="#eef0e7" />
      <rect x="22" y="22" width="426" height="256" rx="14" fill="#f8f8f5" stroke="#d1ccc1" />

      <g opacity="0.48">
        {Array.from({ length: 10 }).map((_, index) => (
          <line
            key={`grid-x-${index}`}
            x1={45 + index * 38}
            y1={30}
            x2={45 + index * 38}
            y2={270}
            stroke="#d7d3ca"
            strokeDasharray="4 8"
          />
        ))}
        {Array.from({ length: 6 }).map((_, index) => (
          <line
            key={`grid-y-${index}`}
            x1={35}
            y1={52 + index * 34}
            x2={435}
            y2={52 + index * 34}
            stroke="#d7d3ca"
            strokeDasharray="4 8"
          />
        ))}
      </g>

      <line x1={35} y1={centerY} x2={435} y2={centerY} stroke="#7b8898" strokeWidth="1.5" strokeDasharray="8 7" />
      <text x="38" y={centerY - 10} fill="#596879" fontSize="11">
        {dict.preview.centerline}
      </text>

      <path
        d={
          mode === 'technical'
            ? `M70 ${centerY - maleRadius} L250 ${centerY - maleTipRadius} L250 ${centerY + maleTipRadius} L70 ${centerY + maleRadius} Z`
            : maleBody
        }
        fill="url(#maleFill)"
        stroke="#1f2c39"
        strokeWidth="2.2"
      />
      <path d="M220 72 L430 72 L430 228 L220 228 Z" fill="#d8d4cb" stroke="#7d776c" strokeWidth="2.4" />
      <path
        d={
          mode === 'technical'
            ? `M220 ${centerY - femaleTipRadius} L400 ${centerY - femaleRadius} L400 ${centerY + femaleRadius} L220 ${centerY + femaleTipRadius} Z`
            : femaleCavity
        }
        fill="#f7f5ee"
        stroke="#8b8376"
        strokeWidth="2.1"
      />

      <rect
        x={model.engagement.startX}
        y="88"
        width={model.engagement.width}
        height="124"
        rx="12"
        fill="rgba(79, 224, 142, 0.14)"
        stroke="rgba(79, 224, 142, 0.58)"
        strokeDasharray="7 5"
      />

      <rect
        x={model.sealZone.startX}
        y="82"
        width={model.sealZone.endX - model.sealZone.startX}
        height="136"
        rx="10"
        fill={
          model.sealZone.mode === 'face'
            ? 'rgba(248, 191, 99, 0.18)'
            : model.sealZone.mode === 'dryseal'
              ? 'rgba(79, 224, 142, 0.18)'
              : 'rgba(125, 183, 255, 0.15)'
        }
        stroke={
          model.sealZone.mode === 'face'
            ? 'rgba(248, 191, 99, 0.52)'
            : model.sealZone.mode === 'dryseal'
              ? 'rgba(79, 224, 142, 0.52)'
              : 'rgba(125, 183, 255, 0.52)'
        }
      />

      {model.mismatchBands.length > 0 ? (
        <rect x="205" y="72" width="205" height="156" rx="12" fill="url(#dangerStripe)" />
      ) : null}

      <line x1="184" y1="44" x2="284" y2="44" stroke="#506172" strokeWidth="2" />
      <polygon points="278,39 292,44 278,49" fill="#506172" />
      <text x="162" y="34" fill="#506172" fontSize="11">
        {dict.preview.assemblyDirection}
      </text>

      <text x="82" y="238" fill="#274058" fontSize="11" fontWeight="600">
        {dict.preview.male} · {model.male.standard} · {model.male.angle}°
      </text>
      <text x="244" y="238" fill="#655f54" fontSize="11" fontWeight="600">
        {dict.preview.female} · {model.female.standard} · {model.female.angle}°
      </text>

      <text x={model.engagement.startX + 8} y="100" fill="#2b6b42" fontSize="11" fontWeight="600">
        {dict.preview.engagement}
      </text>
      <text x={model.sealZone.startX + 8} y="230" fill="#30506f" fontSize="11" fontWeight="600">
        {dict.preview.sealZone}
      </text>
    </svg>
  );
};

export const ThreadPreviewStage = ({
  dict,
  model,
  previewMode,
  onChangeMode,
}: ThreadPreviewStageProps) => (
  <Panel
    title={dict.preview.title}
    description={dict.preview.subtitle}
    actions={
      <div className="inline-flex rounded-2xl border border-white/10 bg-shell-900 p-1">
        {(['section', 'technical'] as const).map((mode) => (
          <button
            key={mode}
            type="button"
            aria-pressed={previewMode === mode}
            className={cn(
              'rounded-xl px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] transition',
              previewMode === mode
                ? 'bg-white/12 text-metal-50'
                : 'text-metal-300 hover:bg-white/6 hover:text-metal-50',
            )}
            onClick={() => onChangeMode(mode)}
          >
            {mode === 'section' ? dict.controls.previewSection : dict.controls.previewTechnical}
          </button>
        ))}
      </div>
    }
    className="h-full"
  >
    <div className="space-y-4">
      <div className="panel-grid relative overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-b from-metal-50 to-metal-100 p-3">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(125,183,255,0.12),transparent_42%)]" />
        <div className="relative aspect-[16/10] overflow-hidden rounded-[1.6rem] border border-shell-800/20 bg-[#edf0e7] shadow-inner">
          <PreviewSvg dict={dict} model={model} mode={previewMode} />
        </div>
      </div>

      <div className="grid gap-2 sm:grid-cols-2">
        {model.diagnostics.map((callout) => {
          const descriptor = dict.diagnostics[callout.diagnostic];
          return (
            <div
              key={callout.id}
              title={descriptor.description}
              className={cn(
                'rounded-2xl border px-3 py-2 text-xs font-semibold uppercase tracking-[0.18em]',
                toneClass[callout.tone],
              )}
            >
              {descriptor.label}
            </div>
          );
        })}
      </div>
    </div>
  </Panel>
);
