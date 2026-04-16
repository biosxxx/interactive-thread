import type { LocaleDictionary } from '@/entities/i18n/lib/types';
import type { CompatibilityResult, ThreadSelection } from '@/entities/thread-config/model/types';
import { Panel } from '@/shared/ui/Panel';
import { StatusBadge } from '@/shared/ui/StatusBadge';

type DiagnosticsPanelProps = {
  dict: LocaleDictionary;
  result: CompatibilityResult;
  male: ThreadSelection;
  female: ThreadSelection;
};

const listClassName = 'space-y-2 text-sm leading-6 text-metal-200';

export const DiagnosticsPanel = ({ dict, result, male, female }: DiagnosticsPanelProps) => {
  const notes = result.notes.map((note) => dict.notes[note]({ male, female }));
  const seal = result.seal.map((item) => dict.seals[item]);
  const adapters = result.adapters.map((item) => dict.adapters[item]);

  return (
    <Panel title={dict.panels.compatibility} description={dict.panels.helpSubtitle} className="h-full">
      <div className="space-y-6">
        <div className="rounded-3xl border border-white/10 bg-shell-900/70 p-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="text-xs font-semibold uppercase tracking-[0.24em] text-metal-300">
                {dict.panels.compatiblePair}
              </div>
              <div className="mt-2 text-lg font-medium text-metal-50">
                {male.standard} {male.size}" → {female.standard} {female.size}"
              </div>
            </div>
            <StatusBadge data-testid="compatibility-status" level={result.level} label={dict.legend[result.level]} />
          </div>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.24em] text-metal-300">{dict.panels.diagnostics}</h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {result.diagnostics.map((diagnostic) => (
              <span
                key={diagnostic}
                className="rounded-full border border-white/12 bg-white/6 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-metal-100"
                title={dict.diagnostics[diagnostic].description}
              >
                {dict.diagnostics[diagnostic].label}
              </span>
            ))}
          </div>
        </div>

        <div className="grid gap-5">
          <section>
            <h3 className="text-xs font-semibold uppercase tracking-[0.24em] text-metal-300">{dict.panels.why}</h3>
            <ul className={`mt-3 ${listClassName}`}>
              {notes.map((note) => (
                <li key={note} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                  {note}
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h3 className="text-xs font-semibold uppercase tracking-[0.24em] text-metal-300">{dict.panels.sealing}</h3>
            <ul className={`mt-3 ${listClassName}`}>
              {(seal.length > 0 ? seal : [dict.empty.none]).map((item) => (
                <li key={item} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                  {item}
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h3 className="text-xs font-semibold uppercase tracking-[0.24em] text-metal-300">{dict.panels.adapter}</h3>
            <ul className={`mt-3 ${listClassName}`}>
              {(adapters.length > 0 ? adapters : [dict.empty.none]).map((item) => (
                <li key={item} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                  {item}
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h3 className="text-xs font-semibold uppercase tracking-[0.24em] text-metal-300">{dict.panels.standards}</h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {(result.standards.length > 0 ? result.standards : [dict.empty.none]).map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-white/12 bg-white/6 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-metal-100"
                >
                  {item}
                </span>
              ))}
            </div>
          </section>
        </div>
      </div>
    </Panel>
  );
};
