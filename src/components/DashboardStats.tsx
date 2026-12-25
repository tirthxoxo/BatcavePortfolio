import React from "react";
import { DASH_STATS, UI_STYLES, QUICK_LINKS } from "../data/dashboard";

// TypeScript dashboard cards for the Batcomputer section.
export default function DashboardStats(): React.JSX.Element {
  return (
    <>
      {DASH_STATS.map((s) => (
        <article className="dash-card" key={s.label}>
          <span>{s.label}</span><strong>{s.value}</strong><p>{s.sub}</p>
        </article>
      ))}
      <article className="dash-card dash-wide">
        <span>UI STYLES DEPLOYED</span><p>{UI_STYLES.join(" · ")}</p>
      </article>
      <article className="dash-card dash-wide">
        <span>QUICK ACCESS</span>
        <p>{QUICK_LINKS.map((l, i) => (
          <React.Fragment key={l.href}>{i > 0 ? " · " : ""}<a href={l.href}>{l.label}</a></React.Fragment>
        ))}</p>
      </article>
    </>
  );
}
