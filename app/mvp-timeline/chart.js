'use client';

import { useEffect, useState } from 'react';
import { GROUPS, SOURCE, TASKS, TICKS, formatRange, leftOf, widthOf } from './plan';

function taskId(item) {
  return `${item.group}-${item.task}`;
}

export default function GanttChart() {
  const [openId, setOpenId] = useState(null);

  const choose = (item) => {
    const id = taskId(item);
    setOpenId((current) => (current === id ? null : id));
  };

  useEffect(() => {
    if (!openId) return;
    document.getElementById('task-detail')?.scrollIntoView({ block: 'center' });
  }, [openId]);

  return (
    <>
      <p className="gantt-hint">Click a bar. The task and its source open under that row.</p>
      <div className="gantt-scroll">
        <div className="gantt" role="table" aria-label="Two FDEs, through 11 February">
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
              <h2 className="gantt-group-name">
                <i className={`swatch ${group === 'Yusuf' ? 'y' : 'd'}`} aria-hidden="true" />
                {group}
                <span>{group === 'Yusuf' ? 'MCP and Console' : 'Chat'}</span>
              </h2>
              {TASKS.filter((item) => item.group === group).map((item) => {
                const id = taskId(item);
                const selected = id === openId;
                const prior = item.waits ? TASKS.find((row) => row.task === item.waits) : null;
                return (
                  <div className="gantt-item" key={id}>
                    <button
                      type="button"
                      className="gantt-row"
                      aria-pressed={selected}
                      aria-expanded={selected}
                      aria-controls="task-detail"
                      onClick={() => choose(item)}
                    >
                      <span className="gantt-names">{item.task}</span>
                      <span className="gantt-track">
                        {TICKS.map((tick) => (
                          <i key={tick.date} className="gantt-line" style={{ left: `${leftOf(tick.date)}%` }} />
                        ))}
                        <span
                          className={`gantt-bar ${item.group === 'Yusuf' ? 'y' : 'd'}`}
                          style={{ left: `${leftOf(item.start)}%`, width: `${widthOf(item.start, item.end)}%` }}
                        />
                      </span>
                      <span className="gantt-when">{formatRange(item.start, item.end)}</span>
                    </button>
                    {selected ? (
                      <section id="task-detail" className="task-detail">
                        <p className={`task-who ${item.group === 'Yusuf' ? 'y' : 'd'}`}>{item.group}</p>
                        <h2>{item.task}</h2>
                        <p className="task-when">{formatRange(item.start, item.end)}</p>
                        <h3>What it has to do</h3>
                        <p>{item.do}</p>
                        {prior ? (
                          <>
                            <h3>Needs the step before</h3>
                            <p>
                              <button type="button" className="task-link" onClick={() => choose(prior)}>
                                {prior.task}
                              </button>
                              <span>{` · ${prior.group}, ${formatRange(prior.start, prior.end)}`}</span>
                            </p>
                          </>
                        ) : null}
                        <h3>Source</h3>
                        <p className="task-doc">{SOURCE}</p>
                        <blockquote>{item.source}</blockquote>
                      </section>
                    ) : null}
                  </div>
                );
              })}
            </section>
          ))}
        </div>
      </div>
    </>
  );
}
