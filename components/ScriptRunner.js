'use client';

import { useEffect } from 'react';

/**
 * Loads the page's scripts in order and cleans them up on navigation.
 * Each entry is either a URL string or { src, integrity } for pinned CDN files.
 */
export default function ScriptRunner({ scripts }) {
  useEffect(() => {
    const added = [];
    let cancelled = false;

    const run = (index) => {
      if (cancelled || index >= scripts.length) return;
      const entry = scripts[index];
      const { src, integrity } = typeof entry === 'string' ? { src: entry } : entry;
      const el = document.createElement('script');
      el.src = src;
      el.async = false;
      if (integrity) {
        el.integrity = integrity;
        el.crossOrigin = 'anonymous';
      }
      el.dataset.lpScript = 'true';
      el.onload = () => run(index + 1);
      el.onerror = () => run(index + 1);
      added.push(el);
      document.body.appendChild(el);
    };

    run(0);

    return () => {
      cancelled = true;
      added.forEach((el) => el.remove());
    };
  }, [scripts]);

  return null;
}
