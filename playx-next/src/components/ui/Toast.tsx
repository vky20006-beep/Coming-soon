'use client';

import { useEffect, useState } from 'react';

export const showToast = (message: string) => {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('show-toast', { detail: message }));
  }
};

export function Toast() {
  const [message, setMessage] = useState('');
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    let timeout: NodeJS.Timeout;

    const handleShowToast = (e: Event) => {
      const customEvent = e as CustomEvent<string>;
      setMessage(customEvent.detail);
      setIsVisible(true);

      clearTimeout(timeout);
      timeout = setTimeout(() => {
        setIsVisible(false);
      }, 4000);
    };

    window.addEventListener('show-toast', handleShowToast);

    return () => {
      window.removeEventListener('show-toast', handleShowToast);
      clearTimeout(timeout);
    };
  }, []);

  return (
    <div
      className={`toast ${isVisible ? 'is-visible' : ''}`}
      id="toast"
      role="alert"
      aria-live="polite"
    >
      {message}
    </div>
  );
}
