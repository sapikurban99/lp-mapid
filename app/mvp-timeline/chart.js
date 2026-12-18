'use client';

import { useState } from 'react';
import { GROUPS, SOURCE, TASKS, TICKS, formatRange, leftOf, widthOf } from './plan';

function taskId(item) {
  return `${item.group}-${item.task}`;
}

export default function GanttChart() {
  const [openId, setOpenId] = useState(null);
  const open = TASKS.find((item) => taskId(item) === openId) || null;
  const waits = open?.waits ? TASKS.find((item) => item.task === open.waits) : null;

  const choose = (item) => {
    const id = taskId(item);
    setOpenId((current) => (current === id ? null : id));
  };

  return (
    <>
      <p className="gantt-hint">Click a bar to read what that task has to do, and the line it came from.</p>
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
              {TASKS.filter((item) => item.group === group).map((item) => {
                const id = taskId(item);
                const selected = id === openId;
                return (
                  <button
                    key={id}
                    type="button"
                    className="gantt-row"
                    aria-pressed={selected}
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
                );
              })}
            </section>
          ))}
        </div>
      </div>

      <section id="task-detail" className="task-detail" aria-live="polite">
        {open ? (
          <>
            <p className={`task-who ${open.group === 'Yusuf' ? 'y' : 'd'}`}>{open.group}</p>
            <h2>{open.task}</h2>
            <p className="task-when">{formatRange(open.start, open.end)}</p>
            <h3>What it has to do</h3>
            <p>{open.do}</p>
            {waits ? (
              <>
                <h3>Needs the step before</h3>
                <p>
                  <button type="button" className="task-link" onClick={() => choose(waits)}>
                    {waits.task}
                  </button>
                  <span> · {waits.group}, {formatRange(waits.start, waits.end)}</span>
                </p>
              </>
            ) : null}
            <h3>Source</h3>
            <p className="task-doc">{SOURCE}</p>
            <blockquote>{open.source}</blockquote>
          </>
        ) : (
          <p className="task-empty">No task selected.</p>
        )}
      </section>
    </>
  );
}
