import React, { useEffect, useState } from 'react';

export const OfflineIndicator: React.FC = () => {
  const [isOnline, setIsOnline] = useState(
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  if (isOnline) return null;

  return (
    <div className="fixed bottom-4 left-4 z-[85] flex items-center gap-2 rounded-xl bg-neutral-950 border border-[#FF6A00] px-3.5 py-2 text-xs font-bold text-white shadow-xl">
      <span className="h-2 w-2 rounded-full bg-[#FF6A00] animate-pulse" />
      Sem conexão — usando dados em cache do BTMFood.
    </div>
  );
};
