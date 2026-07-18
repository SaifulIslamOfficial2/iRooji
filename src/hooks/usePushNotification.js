import { useState, useCallback } from 'react';

/**
 * usePushNotification — Browser/PWA push notification hook
 * Returns: { isSupported, permission, requestPermission, sendLocalNotif }
 */
export default function usePushNotification() {
  const isSupported = 'Notification' in window && 'serviceWorker' in navigator;
  const [permission, setPermission] = useState(
    isSupported ? Notification.permission : 'denied'
  );

  const requestPermission = useCallback(async () => {
    if (!isSupported) return 'denied';
    const result = await Notification.requestPermission();
    setPermission(result);
    return result;
  }, [isSupported]);

  /**
   * Show an instant local notification (no server needed)
   */
  const sendLocalNotif = useCallback(async (title, body, url = '/') => {
    if (permission !== 'granted') return;
    try {
      const reg = await navigator.serviceWorker.ready;
      await reg.showNotification(title, {
        body,
        icon: '/icon.png',
        badge: '/icon.png',
        data: { url },
        vibrate: [200, 100, 200],
      });
    } catch (e) {
      console.warn('Notification failed:', e);
    }
  }, [permission]);

  return { isSupported, permission, requestPermission, sendLocalNotif };
}
