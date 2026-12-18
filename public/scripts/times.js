import { h } from 'preact';
import { useClockerContext } from './context.js';
import {
  formatTime,
  formatDateTime,
  formatDayDateTime,
  formatDuration
} from './formatting.js';

export function Times() {
  const { times } = useClockerContext();

  return h('div', null,
    h('ul', null, times.map(Time))
  );
}

function Time(time) {
  const inDate = new Date(time.in);
  const inStr = formatDayDateTime(inDate);

  if (time.out === undefined) {
    return h('li', null, `${inStr} — ...`) ;
  }

  const outDate = new Date(time.out);
  const outStr = isSameDay(inDate, outDate) ? formatTime(outDate) : formatDateTime(outDate);
  const duration = formatDuration(time.in, time.out);

  return h('li', null, `${inStr} — ${outStr} (${duration})`);
}

function isSameDay(dateA, dateB) {
  return dateA.getDate() === dateB.getDate()
    && dateA.getMonth() === dateB.getMonth()
    && dateA.getFullYear() === dateB.getFullYear();
}
