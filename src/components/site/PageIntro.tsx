import type { CSSProperties, ReactNode } from "react";

const delay = (seconds: number) => ({ "--d": `${seconds}s` }) as CSSProperties;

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
      <div className="page-intro__disc" aria-hidden="true"><span>{index}</span></div>
      <div className="wrap">
        <p className="page-intro__top mono intro-in" style={delay(0.02)}>
          <span>CAT. FTT–LP–{index}</span>
          <span>Side A</span>
          <span>33⅓ RPM</span>
          <span>Fromthetrap Ent.</span>
        </p>
        <p className="index mono intro-in" style={delay(0.04)}><span>{index}</span> {kicker}</p>
        <h1 className="page-intro__title intro-in" style={delay(0.12)}>{title}</h1>
        <p className="page-intro__lead intro-in" style={delay(0.22)}>{lead}</p>
        {meta && meta.length > 0 && (
          <div className="page-intro__meta mono intro-in" style={delay(0.3)}>
            {meta.map((m) => <span key={m}>{m}</span>)}
          </div>
        )}
      </div>
      {line && <p className="page-intro__line mono intro-line" style={delay(0.4)} aria-hidden="true">{line}</p>}
    </section>
  );
}
