// Home page: Agent, MCP Server and Console. Copy follows the Q1 2027 direction.
const ITEMS = [
  {
    id: 'agent',
    kicker: 'For non-developers',
    title: 'Agent',
    body: 'A chat that builds the result for you: a WebGIS dashboard, a PDF report or an infographic. Example: a laundry chain uploads its sales sheet and gets a WebGIS of every branch, refreshed each week.',
    note: 'Opens after the MCP Server',
    href: '#demo',
    link: 'Try the Agent',
  },
  {
    id: 'mcp',
    kicker: 'For developers',
    title: 'MCP',
    body: 'The spatial backend. It makes MAPID data, Maps and GEO MAPID usable by any AI. Claude, Cursor, ChatGPT or your own app call the same tools. Example: a tower company builds its own asset map, without a months-long project.',
    note: 'First to launch',
    href: '/data-and-apis',
    link: 'See the data and APIs',
  },
  {
    id: 'console',
    kicker: 'For developers and admins',
    title: 'Console',
    body: 'Keys, docs, usage, token spend and billing in one place. Every job from the Agent or the MCP Server is logged, with a usage limit so cost stays in check. The price numbers are not set yet.',
    note: 'Ships with the MCP Server',
    href: '/early-access',
    link: 'Get early access',
  },
];

export default function Benefits() {
  return (
    <section id="parts" className="sec" aria-labelledby="parts-title" style={{ background: '#ffffff' }}>
      <div className="wrap">
        <div style={{ maxWidth: 760 }}>
          <p className="label" style={{ color: '#5c5c5c' }}>
            How it fits
          </p>
          <h2 id="parts-title" className="h-sec">
            Three parts. One engine.
          </h2>
          <p className="lead">
            General AI agents try to do everything. MAPID MCP does spatial only, on top of the MAPID ecosystem. The
            Agent and your own AI or app call the same MCP Server, and the Console keeps the keys, usage and bill for
            both.
          </p>
        </div>
        <ul className="benefits">
          {ITEMS.map((item) => (
            <li key={item.id} id={item.id} className="benefit">
              <span className="benefit-n">{item.kicker}</span>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
              <p className="benefit-note">{item.note}</p>
              <a href={item.href}>{item.link}</a>
            </li>
          ))}
        </ul>
        <p className="benefits-more">
          Command center, 3D and AR come later, based on demand. The default output is a WebGIS dashboard.
        </p>
      </div>
    </section>
  );
}
