import { MALE_STANDARDS, FEMALE_STANDARDS, familyOf } from '@/entities/thread-config/model/catalogs';
import { matrixLookup } from '@/entities/thread-config/lib/build-matrix';
import { filterStandardsByFamilies } from '@/entities/thread-config/model/selectors';
import type {
  MatrixCell,
  ThreadFamily,
  ThreadStandard,
} from '@/entities/thread-config/model/types';
import type { LocaleDictionary } from '@/entities/i18n/lib/types';
import { Panel } from '@/shared/ui/Panel';
import { cn } from '@/shared/lib/cn';

type MatrixPanelProps = {
  dict: LocaleDictionary;
  cells: MatrixCell[];
  familyFilter: ThreadFamily[];
  toggleFamily: (family: ThreadFamily) => void;
  applyPair: (male: ThreadStandard, female: ThreadStandard) => void;
};

const levelCellClass = {
  ok: 'border-signal-ok/30 bg-signal-ok/12 text-signal-ok',
  caution: 'border-signal-caution/30 bg-signal-caution/12 text-signal-caution',
  no: 'border-signal-no/30 bg-signal-no/12 text-signal-no',
};

export const MatrixPanel = ({
  dict,
  cells,
  familyFilter,
  toggleFamily,
  applyPair,
}: MatrixPanelProps) => {
  const activeFamilies = familyFilter.length === 0 ? (['BSP', 'NPT'] as ThreadFamily[]) : familyFilter;
  const rows = filterStandardsByFamilies(MALE_STANDARDS, activeFamilies, familyOf);
  const columns = filterStandardsByFamilies(FEMALE_STANDARDS, activeFamilies, familyOf);

  return (
    <Panel
      title={dict.controls.matrix}
      description={dict.controls.clickToApply}
      actions={
        <div className="flex flex-wrap gap-2">
          {(['BSP', 'NPT'] as ThreadFamily[]).map((family) => {
            const active = familyFilter.includes(family);
            return (
              <button
                key={family}
                type="button"
                className={cn(
                  'rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] transition',
                  active
                    ? 'border-signal-info/60 bg-signal-info/15 text-signal-info'
                    : 'border-white/12 bg-white/5 text-metal-200 hover:bg-white/10',
                )}
                onClick={() => toggleFamily(family)}
              >
                {dict.families[family]}
              </button>
            );
          })}
        </div>
      }
    >
      <div className="overflow-auto rounded-3xl border border-white/10">
        <table className="min-w-full border-separate border-spacing-0 text-sm">
          <thead className="sticky top-0 z-10 bg-shell-900/95 backdrop-blur">
            <tr>
              <th className="sticky left-0 z-20 border-b border-r border-white/10 bg-shell-900/95 px-4 py-3 text-left text-xs font-semibold uppercase tracking-[0.24em] text-metal-300">
                {dict.controls.maleStandard} → {dict.controls.femaleStandard}
              </th>
              {columns.map((column) => (
                <th
                  key={column}
                  className="border-b border-white/10 px-4 py-3 text-center text-xs font-semibold uppercase tracking-[0.24em] text-metal-300"
                >
                  {dict.standards[column].short}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row}>
                <th className="sticky left-0 z-10 border-r border-white/10 bg-shell-900/95 px-4 py-3 text-left text-xs font-semibold uppercase tracking-[0.24em] text-metal-300">
                  {dict.standards[row].short}
                </th>
                {columns.map((column) => {
                  const cell = matrixLookup(cells, row, column);

                  if (!cell) {
                    return <td key={`${row}-${column}`} className="border-t border-white/10 px-4 py-3" />;
                  }

                  const tooltip = `${dict.legend[cell.result.level]} · ${dict.notes[cell.result.notes[0]]({
                    male: { standard: row, gender: 'male', size: '1/2' },
                    female: { standard: column, gender: 'female', size: '1/2' },
                  })}`;

                  return (
                    <td key={`${row}-${column}`} className="border-t border-white/10 p-2">
                      <button
                        type="button"
                        title={tooltip}
                        aria-label={`${row} to ${column}`}
                        className={cn(
                          'w-full rounded-2xl border px-3 py-3 text-center text-xs font-semibold uppercase tracking-[0.18em] transition hover:scale-[0.985]',
                          levelCellClass[cell.result.level],
                        )}
                        onClick={() => applyPair(row, column)}
                      >
                        {dict.legend[cell.result.level]}
                      </button>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Panel>
  );
};
