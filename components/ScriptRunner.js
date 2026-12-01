'use client';

import { useEffect } from 'react';

/**
 * Loads the page's original scripts in order and cleans them up on navigation.
 * The scripts are the unmodified scripts from the source HTML files.
 */
export default function ScriptRunner({ scripts }) {
  useEffect(() => {
    const added = [];
    let cancelled = false;

    const run = (index) => {
      if (cancelled || index >= scripts.length) return;
      const src = scripts[index];
      const el = document.createElement('script');
      el.src = src;
      el.async = false;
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
