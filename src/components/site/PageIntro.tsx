import type { ReactNode } from "react";

export function PageIntro({
  index,
  kicker,
  title,
  lead,
  meta,
  theme = "ink",
  line,
}: {
  index: string;
  kicker: string;
  title: ReactNode;
  lead: string;
  meta?: string[];
  theme?: "ink" | "chalk";
  line?: string;
}) {
  return (
    <section className={`page-intro page-intro--${theme}`}>
      <div className="wrap">
        <p className="index mono"><span>{index}</span> {kicker}</p>
        <h1 className="page-intro__title">{title}</h1>
        <p className="page-intro__lead">{lead}</p>
        {meta && meta.length > 0 && (
          <div className="page-intro__meta mono">
            {meta.map((m) => <span key={m}>{m}</span>)}
          </div>
        )}
      </div>
      {line && <p className="page-intro__line mono" aria-hidden="true">{line}</p>}
    </section>
  );
}
