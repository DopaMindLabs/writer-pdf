import { useState, useEffect } from 'react';
export const useFocus = () => {
  const [phase, set] = useState<'off' | 'start' | 'active' | 'end'>('off');
  const [time, tick] = useState(0);
  const [question, ask] = useState('');
  const [found, note] = useState('');
  const [nextStart, remember] = useState('');
  const stop = () => {
    set('off');
    tick(0);
  };
  const start = () => {
    tick(0);
    set('active');
  };
  useEffect(() => {
    if (phase !== 'active') return;
    const timer = setInterval(() => {
      tick((v) => v + 1);
    }, 60000);
    return () => {
      clearInterval(timer);
    };
  }, [phase]);
  return { phase, set, start, stop, time, question, ask, found, note, nextStart, remember };
};
