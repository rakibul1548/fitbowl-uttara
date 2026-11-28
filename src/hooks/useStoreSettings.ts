'use client';

import { useCallback, useEffect, useState } from 'react';
import { StoreSettings } from '@/types/database';
import { INITIAL_SETTINGS, normalizeSettings } from '@/lib/constants/seed';
import { getStoreSettings } from '@/lib/supabase/service';

/**
 * Loads live StoreSettings from /api/settings and refreshes on window focus or settings updates.
 */
export function useStoreSettings() {
  const [settings, setSettings] = useState<StoreSettings>(INITIAL_SETTINGS);
  const [loaded, setLoaded] = useState(false);

  const refresh = useCallback(async () => {
    try {
      const latest = await getStoreSettings();
      setSettings(normalizeSettings(latest));
    } catch (err) {
      console.warn('Failed to refresh store settings:', err);
    } finally {
      setLoaded(true);
    }
  }, []);

  useEffect(() => {
    refresh();

    const handleFocus = () => {
      refresh();
    };
    const handleSettingsUpdated = (event: Event) => {
      const custom = event as CustomEvent<StoreSettings>;
      if (custom.detail) {
        setSettings(normalizeSettings(custom.detail));
        setLoaded(true);
      } else {
        refresh();
      }
    };

    window.addEventListener('focus', handleFocus);
    window.addEventListener('fitbowl-settings-updated', handleSettingsUpdated);
    return () => {
      window.removeEventListener('focus', handleFocus);
      window.removeEventListener('fitbowl-settings-updated', handleSettingsUpdated);
    };
  }, [refresh]);

  return { settings, loaded, refresh };
}
