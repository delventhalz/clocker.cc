import { h } from 'preact';
import { ClockProvider } from './clock.js';
import { AppProvider } from './context.js';
import { Controls } from './controls.js';
import { Times } from './times.js';

export function App() {
  return h(AppProvider, null,
    h(ClockProvider, null,
      h(Controls),
      h(Times)
    )
  );
}
