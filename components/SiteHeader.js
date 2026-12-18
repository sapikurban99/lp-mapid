'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { NAV, hidesChrome } from '../lib/site';

function isCurrent(pathname, href) {
  return href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`);
}

export default function SiteHeader() {
  const pathname = usePathname() || '/';
  const [open, setOpen] = useState(false);
  const toggleRef = useRef(null);
  const drawerRef = useRef(null);

  const close = (returnFocus) => {
    setOpen(false);
    if (returnFocus) toggleRef.current?.focus();
  };

  useEffect(() => {
    if (!open || hidesChrome(pathname)) return undefined;
    drawerRef.current?.querySelector('a')?.focus();
    const onKey = (e) => {
      if (e.key === 'Escape') close(true);
    };
    const onResize = () => {
      if (window.innerWidth > 1100) setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      document.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, [open, pathname]);

  if (hidesChrome(pathname)) return null;

  const links = NAV.map((item) => (
    <li key={item.href}>
      <a
        className="navlink"
        href={item.href}
        aria-current={isCurrent(pathname, item.href) ? 'page' : undefined}
        onClick={() => close(false)}
      >
        {item.label}
      </a>
    </li>
  ));

  return (
    <>
      <a href="#main" className="skip">
        Skip to content
      </a>
      <div className="topbar">
        <div className="wrap">
          <span>Indonesia</span>
          <a href="https://mapid.co.id">mapid.co.id</a>
        </div>
      </div>
      <header className="site-header">
        <nav aria-label="Main" className="wrap site-nav">
          <a href="/" className="brand" aria-label="MAPID Platform home">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/mapid-logo.png" alt="MAPID" width="112" height="24" />
            <span>Platform</span>
          </a>
          <ul className="nav-links">{links}</ul>
          <a
            className="pill pill-dark nav-cta"
            href="/early-access"
            aria-current={pathname === '/early-access' ? 'page' : undefined}
          >
            Get early access
          </a>
          <button
            ref={toggleRef}
            type="button"
            className="nav-toggle"
            aria-expanded={open}
            aria-controls="site-drawer"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              {open ? (
                <path d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </nav>
        <div id="site-drawer" ref={drawerRef} className="drawer" hidden={!open}>
          <div className="wrap">
            <ul>{links}</ul>
            <a className="pill pill-dark" href="/early-access" onClick={() => close(false)}>
              Get early access
            </a>
          </div>
        </div>
      </header>
    </>
  );
}
