// Closing call to action used at the bottom of every page except /early-access.
export default function CtaBand() {
  return (
    <section className="vcta ondark cta-band" aria-labelledby="cta-band-title">
      <div className="wrap cta-band-inner">
        <h2 id="cta-band-title" className="cta-band-title">
          Get early access to MAPID Platform.
        </h2>
        <p className="cta-band-lead">Access opens in stages. We will email you when it is your turn.</p>
        <a className="pill pill-ondark" href="/early-access">
          Get early access
        </a>
      </div>
    </section>
  );
}
