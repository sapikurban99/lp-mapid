import './timeline.css';
import GanttChart from './chart';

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
      <GanttChart />
    </main>
  );
}
