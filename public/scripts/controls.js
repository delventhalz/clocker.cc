import { h } from 'preact';
import { useClock } from './clock.js';
import { useAppContext } from './context.js';
import { formatTime, formatDuration } from './formatting.js';

export function Controls() {
  const clock = useClock();
  const {
    getActiveGroup,
    getActiveTimes,
    addGroup,
    clockIn,
    clockOut
  } = useAppContext();

  const activeTimes = getActiveTimes();
  const isClockedIn = activeTimes.length > 0;

  const inLabel = isClockedIn
    ? 'Clock in'
    : `Clock in (${formatTime(clock)})`;
  const outLabel = isClockedIn
    ? `Clock out (${formatDuration(activeTimes[0].in, clock.getTime())})`
    : 'Clock out';

  const onClockIn = () => {
    clockIn(getActiveGroup().id);
  };

  const onClockOut = () => {
    clockOut(0);
  };

  return h('div', null,
    h('button', { disabled: isClockedIn, onClick: onClockIn }, inLabel),
    h('button', { disabled: !isClockedIn, onClick: onClockOut }, outLabel)
  );
}
