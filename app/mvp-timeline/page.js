import './timeline.css';
import { GROUPS, TASKS, TICKS, formatRange, leftOf, widthOf } from './plan';

export const metadata = {
  title: 'Two FDEs, five weeks',
  description: 'Internal kickoff plan. Not for distribution.',
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: { index: false, follow: false, noimageindex: true },
  },
  alternates: { canonical: '/mvp-timeline' },
  openGraph: {
    title: 'Two FDEs, five weeks',
    description: 'Internal kickoff plan. Not for distribution.',
    url: '/mvp-timeline',
  },
  twitter: {
    card: 'summary',
    title: 'Two FDEs, five weeks',
    description: 'Internal kickoff plan. Not for distribution.',
  },
};

export default function MvpTimelinePage() {
  return (
    <main id="main" className="gantt-page">
      <header className="gantt-head">
        <p className="gantt-eye">Platform kickoff · 11 January 2027</p>
        <h1>Two FDEs, five weeks.</h1>
        <p className="gantt-sub">Yusuf on MCP and Console. Difta on chat. An estimate, not a commitment.</p>
      </header>

      <div className="gantt-scroll">
        <div className="gantt" role="table" aria-label="Two FDEs, five weeks">
          <div className="gantt-scale" aria-hidden="true">
            <div className="gantt-names" />
            <div className="gantt-track">
              {TICKS.map((tick) => (
                <span key={tick.date} className="gantt-tick" style={{ left: `${leftOf(tick.date)}%` }}>
                  {tick.label}
                </span>
              ))}
            </div>
            <div className="gantt-when" />
          </div>

          {GROUPS.map((group) => (
            <section className="gantt-group" key={group}>
              <h2 className={`gantt-group-name ${group === 'Yusuf' ? 'y' : 'd'}`}>{group}</h2>
              {TASKS.filter((item) => item.group === group).map((item) => (
                <div className="gantt-row" role="row" key={`${item.group}-${item.task}`}>
                  <div className="gantt-names" role="rowheader">{item.task}</div>
                  <div className="gantt-track">
                    {TICKS.map((tick) => (
                      <i key={tick.date} className="gantt-line" style={{ left: `${leftOf(tick.date)}%` }} />
                    ))}
                    <span
                      className={`gantt-bar ${item.group === 'Yusuf' ? 'y' : 'd'}`}
                      style={{ left: `${leftOf(item.start)}%`, width: `${widthOf(item.start, item.end)}%` }}
                      title={`${item.task}: ${formatRange(item.start, item.end)}`}
                    />
                  </div>
                  <div className="gantt-when">{formatRange(item.start, item.end)}</div>
                </div>
              ))}
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
