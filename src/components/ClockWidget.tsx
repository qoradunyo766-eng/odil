import { useState, useEffect } from 'react';

export default function ClockWidget() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const timeString = time.toLocaleTimeString('uz-UZ', { 
    hour: '2-digit', 
    minute: '2-digit', 
    second: '2-digit',
    hour12: false 
  });

  return (
    <div className="fixed bottom-8 left-8 z-50 glass p-4 flex items-center gap-4">
      <div className="flex flex-col">
        <div className="text-2xl font-display text-brand-yellow tracking-widest">
          {timeString}
        </div>
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
          <span className="text-[10px] font-bold opacity-80 uppercase">Ochiq — 24/7</span>
        </div>
      </div>
      <div className="h-8 w-[1px] bg-white/20" />
      <div className="text-xs font-bold opacity-90">
        +998 55 500 13 33
      </div>
    </div>
  );
}
