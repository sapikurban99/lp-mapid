// Home page: the three main benefits. Text comes from the existing section leads.
const ITEMS = [
  {
    title: 'You say what you need. We handle the GIS.',
    body: 'No need to know buffer, clip, dissolve or spatial join. MAPID picks and chains the right operations for every question.',
    href: '/how-it-works#tanya',
    link: 'See what you can ask',
  },
  {
    title: 'Accuracy is built in, not bolted on.',
    body: 'General chatbots can give spatial answers that look right but are wrong. MAPID checks at three points.',
    href: '/how-it-works#akurasi',
    link: 'How accuracy is checked',
  },
  {
    title: 'Get the output you asked for.',
    body: 'Every output splits into layers you can edit one by one and take to other tools.',
    href: '/how-it-works#output',
    link: 'See the outputs',
  },
];

export default function Benefits() {
  return (
    <section id="why" className="sec" aria-labelledby="why-title" style={{ background: '#ffffff' }}>
      <div className="wrap">
        <div style={{ maxWidth: 720 }}>
          <p className="label" style={{ color: '#5c5c5c' }}>
            Why MAPID Platform
          </p>
          <h2 id="why-title" className="h-sec">
            Spatial answers, without the GIS work.
          </h2>
        </div>
        <ul className="benefits">
          {ITEMS.map((item, i) => (
            <li key={item.href} className="benefit">
              <span className="benefit-n" aria-hidden="true">
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
              <a href={item.href}>{item.link}</a>
            </li>
          ))}
        </ul>
        <p className="benefits-more">
          <a className="pill pill-light" href="/how-it-works">
            How it works
          </a>
        </p>
      </div>
    </section>
  );
}
