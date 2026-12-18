import { h, createContext } from 'preact';
import { useContext, useEffect, useState } from 'preact/hooks';

const ClockContext = createContext(null);

export function useClock() {
  return useContext(ClockContext);
}

export function ClockProvider({ children }) {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    let timeoutId;

    const tick = () => {
      const nextTime = new Date();
      setCurrentTime(nextTime);
      timeoutId = setTimeout(tick, 1000 - nextTime.getTime() % 1000);
    };

    tick();

    return () => {
      clearTimeout(timeoutId);
    };
  }, []);

  return h(ClockContext.Provider, {
    value: currentTime
  }, children);
}
