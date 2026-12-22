import { beforeEach } from 'vitest';

beforeEach(() => {
  document.body.innerHTML = '<div id="domassist"></div>';
  delete window._domassistevents;
});

export function teardown(el) {
  while (el.firstChild) {
    el.removeChild(el.firstChild);
  }
}
