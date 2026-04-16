import { useEffect } from 'react';
import { getDictionary } from '@/entities/i18n/lib/get-dictionary';
import { selectAssemblySummary } from '@/entities/thread-config/model/selectors';
import { useConfiguratorStore } from '@/entities/thread-config/model/store';
import { AppShell } from '@/widgets/app-shell/ui/AppShell';
import { CompatibilityPanel } from '@/widgets/compatibility-panel/ui/CompatibilityPanel';
import { DiagnosticsPanel } from '@/widgets/diagnostics-panel/ui/DiagnosticsPanel';
import { HelpPanel } from '@/widgets/help-panel/ui/HelpPanel';
import { MatrixPanel } from '@/widgets/matrix-panel/ui/MatrixPanel';
import { ThreadPreviewStage } from '@/widgets/thread-preview-stage/ui/ThreadPreviewStage';
import { cn } from '@/shared/lib/cn';

export const ConfiguratorPage = () => {
  const store = useConfiguratorStore();
  const dict = getDictionary(store.language);
  const { result, preview, matrix } = selectAssemblySummary(store);

  useEffect(() => {
    document.title = dict.meta.title;
    document.documentElement.lang = dict.language;
    const description = document.querySelector('meta[name="description"]');

    if (description) {
      description.setAttribute('content', dict.meta.description);
    }
  }, [dict]);

  return (
    <AppShell
      eyebrow={dict.shell.eyebrow}
      title={dict.shell.title}
      subtitle={dict.shell.subtitle}
      toolbar={
        <div className="grid gap-3 rounded-[1.75rem] border border-white/10 bg-shell-900/70 p-3 sm:grid-cols-2">
          <div>
            <div className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-metal-300">
              {dict.controls.languageLabel}
            </div>
            <div className="flex flex-wrap gap-2">
              {(['en', 'ru', 'et'] as const).map((language) => (
                <button
                  key={language}
                  type="button"
                  aria-pressed={store.language === language}
                  className={cn(
                    'rounded-full border px-3 py-2 text-xs font-semibold uppercase tracking-[0.18em] transition',
                    store.language === language
                      ? 'border-signal-info/60 bg-signal-info/18 text-signal-info'
                      : 'border-white/12 bg-white/5 text-metal-200 hover:bg-white/10',
                  )}
                  onClick={() => store.setLanguage(language)}
                >
                  {language}
                </button>
              ))}
            </div>
          </div>
          <div>
            <div className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-metal-300">
              {dict.controls.previewMode}
            </div>
            <div className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-metal-100">
              {store.previewMode === 'section' ? dict.preview.sectionView : dict.preview.technicalView}
            </div>
          </div>
        </div>
      }
    >
      <div className="grid gap-6 xl:grid-cols-[320px_minmax(0,1fr)_360px]">
        <CompatibilityPanel
          dict={dict}
          male={store.male}
          female={store.female}
          setMaleStandard={store.setMaleStandard}
          setFemaleStandard={store.setFemaleStandard}
          setMaleSize={store.setMaleSize}
          setFemaleSize={store.setFemaleSize}
        />

        <ThreadPreviewStage
          dict={dict}
          model={preview}
          previewMode={store.previewMode}
          onChangeMode={store.setPreviewMode}
        />

        <DiagnosticsPanel dict={dict} result={result} male={store.male} female={store.female} />
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
        <MatrixPanel
          dict={dict}
          cells={matrix}
          familyFilter={store.matrixFamilyFilter}
          toggleFamily={store.toggleMatrixFamily}
          applyPair={store.applyMatrixPair}
        />
        <HelpPanel dict={dict} />
      </div>
    </AppShell>
  );
};
