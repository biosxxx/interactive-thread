import type { LocaleDictionary } from '@/entities/i18n/lib/types';
import { Panel } from '@/shared/ui/Panel';

type HelpPanelProps = {
  dict: LocaleDictionary;
};

export const HelpPanel = ({ dict }: HelpPanelProps) => (
  <Panel title={dict.panels.helpTitle} description={dict.panels.helpSubtitle}>
    <div className="grid gap-4 lg:grid-cols-2">
      {dict.helpSections.map((section) => (
        <article
          key={section.title}
          className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/8 to-white/4 p-5"
        >
          <h3 className="text-lg font-medium text-metal-50">{section.title}</h3>
          <p className="mt-3 text-sm leading-7 text-metal-300">{section.body}</p>
        </article>
      ))}
    </div>
  </Panel>
);
