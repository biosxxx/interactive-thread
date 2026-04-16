import type { LocaleDictionary } from '@/entities/i18n/lib/types';
import { MALE_STANDARDS, FEMALE_STANDARDS, THREAD_SIZES } from '@/entities/thread-config/model/catalogs';
import type { ThreadSelection, ThreadStandard } from '@/entities/thread-config/model/types';
import { Panel } from '@/shared/ui/Panel';
import { cn } from '@/shared/lib/cn';

type CompatibilityPanelProps = {
  dict: LocaleDictionary;
  male: ThreadSelection;
  female: ThreadSelection;
  setMaleStandard: (standard: ThreadStandard) => void;
  setFemaleStandard: (standard: ThreadStandard) => void;
  setMaleSize: (size: ThreadSelection['size']) => void;
  setFemaleSize: (size: ThreadSelection['size']) => void;
};

const fieldClassName =
  'w-full rounded-2xl border border-white/12 bg-shell-900 px-4 py-3 text-sm text-metal-50 outline-none transition focus:border-signal-info focus:ring-2 focus:ring-signal-info/25';

export const CompatibilityPanel = ({
  dict,
  male,
  female,
  setMaleStandard,
  setFemaleStandard,
  setMaleSize,
  setFemaleSize,
}: CompatibilityPanelProps) => (
  <Panel title={dict.controls.standards} description={dict.preview.subtitle} className="h-full">
    <div className="space-y-5">
      <div className="rounded-3xl border border-white/10 bg-shell-900/70 p-4">
        <div className="mb-4 text-xs font-semibold uppercase tracking-[0.24em] text-metal-300">
          {dict.controls.maleStandard}
        </div>
        <div className="grid gap-3">
          <label className="grid gap-2 text-sm text-metal-200">
            <span>{dict.controls.maleStandard}</span>
            <select
              data-testid="male-standard-select"
              aria-label={dict.controls.maleStandard}
              className={fieldClassName}
              value={male.standard}
              onChange={(event) => setMaleStandard(event.target.value as ThreadStandard)}
            >
              {MALE_STANDARDS.map((standard) => (
                <option key={standard} value={standard}>
                  {dict.standards[standard].label}
                </option>
              ))}
            </select>
          </label>
          <label className="grid gap-2 text-sm text-metal-200">
            <span>{dict.controls.maleSize}</span>
            <select
              data-testid="male-size-select"
              aria-label={dict.controls.maleSize}
              className={fieldClassName}
              value={male.size}
              onChange={(event) => setMaleSize(event.target.value as ThreadSelection['size'])}
            >
              {THREAD_SIZES.map((size) => (
                <option key={size} value={size}>
                  {size}"
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      <div className="rounded-3xl border border-white/10 bg-shell-900/70 p-4">
        <div className="mb-4 text-xs font-semibold uppercase tracking-[0.24em] text-metal-300">
          {dict.controls.femaleStandard}
        </div>
        <div className="grid gap-3">
          <label className="grid gap-2 text-sm text-metal-200">
            <span>{dict.controls.femaleStandard}</span>
            <select
              data-testid="female-standard-select"
              aria-label={dict.controls.femaleStandard}
              className={fieldClassName}
              value={female.standard}
              onChange={(event) => setFemaleStandard(event.target.value as ThreadStandard)}
            >
              {FEMALE_STANDARDS.map((standard) => (
                <option key={standard} value={standard}>
                  {dict.standards[standard].label}
                </option>
              ))}
            </select>
          </label>
          <label className="grid gap-2 text-sm text-metal-200">
            <span>{dict.controls.femaleSize}</span>
            <select
              data-testid="female-size-select"
              aria-label={dict.controls.femaleSize}
              className={fieldClassName}
              value={female.size}
              onChange={(event) => setFemaleSize(event.target.value as ThreadSelection['size'])}
            >
              {THREAD_SIZES.map((size) => (
                <option key={size} value={size}>
                  {size}"
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      <div className="grid gap-3">
        {[male.standard, female.standard].map((standard, index) => (
          <article
            key={`${standard}-${index}`}
            className={cn(
              'rounded-3xl border border-white/10 bg-gradient-to-br p-4',
              index === 0 ? 'from-signal-info/15 to-white/4' : 'from-signal-ok/10 to-white/4',
            )}
          >
            <div className="text-xs font-semibold uppercase tracking-[0.24em] text-metal-200">
              {dict.standards[standard].short}
            </div>
            <div className="mt-2 text-sm font-medium text-metal-50">{dict.standards[standard].label}</div>
            <p className="mt-2 text-sm leading-6 text-metal-300">{dict.standards[standard].blurb}</p>
          </article>
        ))}
      </div>
    </div>
  </Panel>
);
