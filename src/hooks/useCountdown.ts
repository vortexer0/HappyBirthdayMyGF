import { useEffect, useState } from 'react';

export interface CountdownState {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isBirthdayReached: boolean;
}

function computeCountdown(targetTimestamp: number): CountdownState {
  const now = Date.now();
  const diff = targetTimestamp - now;

  if (Number.isNaN(targetTimestamp) || diff <= 0) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      isBirthdayReached: true,
    };
  }

  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return {
    days,
    hours,
    minutes,
    seconds,
    isBirthdayReached: false,
  };
}

export function useCountdown(targetDateISO: string): CountdownState {
  const targetTimestamp = new Date(targetDateISO).getTime();
  const [state, setState] = useState<CountdownState>(() =>
    computeCountdown(targetTimestamp),
  );

  useEffect(() => {
    setState(computeCountdown(targetTimestamp));
    const intervalId = window.setInterval(() => {
      setState(computeCountdown(targetTimestamp));
    }, 1000);

    return () => window.clearInterval(intervalId);
  }, [targetTimestamp]);

  return state;
}
