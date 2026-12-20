import { useId, type ReactNode } from 'react';

interface ResultCardProps {
  kind: 'prospects' | 'leads' | 'customers';
  title: string;
  icon: ReactNode;
  count: string;
  share: string;
  /** How much of the progress bar is filled, from 0 to 100. */
  fill: number;
}

export function ResultCard({ kind, title, icon, count, share, fill }: ResultCardProps) {
  const titleId = useId();
  return (
    <section className={`card card--${kind}`} aria-labelledby={titleId}>
      <header className="card__header">
        <span className="card__icon">{icon}</span>
        <h2 id={titleId}>{title}</h2>
        <span className="card__share">{share}</span>
      </header>
      <p className="card__count">{count}</p>
      <div className="card__progress" aria-hidden="true">
        <div style={{ width: `${fill}%` }} />
      </div>
    </section>
  );
}
