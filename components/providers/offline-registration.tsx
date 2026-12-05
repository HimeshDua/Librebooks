'use client';

import {useEffect} from 'react';

export function OfflineRegistration() {
  useEffect(() => {
    if (!('serviceWorker' in navigator)) return;

    void navigator.serviceWorker.register('/sw.js', {updateViaCache: 'none'}).catch(() => {
      // A browser that blocks service workers can still use the site online.
    });
  }, []);

  return null;
}
