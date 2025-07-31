
'use client';

import { useState, useEffect } from 'react';
import { Timer } from 'lucide-react';

export function CountdownTimer() {
  const initialHours = 11;
  const initialMinutes = 59;
  const initialSeconds = 59;

  const [timeLeft, setTimeLeft] = useState({
    hours: initialHours,
    minutes: initialMinutes,
    seconds: initialSeconds,
  });

  useEffect(() => {
    const countdown = setInterval(() => {
      setTimeLeft(prevTime => {
        if (prevTime.seconds > 0) {
          return { ...prevTime, seconds: prevTime.seconds - 1 };
        }
        if (prevTime.minutes > 0) {
          return { ...prevTime, minutes: prevTime.minutes - 1, seconds: 59 };
        }
        if (prevTime.hours > 0) {
          return { hours: prevTime.hours - 1, minutes: 59, seconds: 59 };
        }
        clearInterval(countdown);
        return prevTime;
      });
    }, 1000);

    return () => clearInterval(countdown);
  }, []);

  return (
    <div className="text-center text-white">
      <div className="flex items-center justify-center gap-2">
        <Timer className="h-6 w-6" />
        <p className="font-bold text-lg">¡Oferta por tiempo limitado!</p>
      </div>
      <p className="text-2xl font-bold tracking-wider">
        {String(timeLeft.hours).padStart(2, '0')}:{String(timeLeft.minutes).padStart(2, '0')}:{String(timeLeft.seconds).padStart(2, '0')}
      </p>
    </div>
  );
}
