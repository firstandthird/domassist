import domassist from '../domassist.js';
import { test, expect } from 'vitest';

test('show, hide - Selector', () => {
  const el = domassist.findOne('#domassist');
  el.style.display = 'inline';

  domassist.hide('#domassist');
  domassist.hide('#domassist');
  expect(el.style.display, 'Element hidden').toBe('none');
  domassist.show('#domassist');
  expect(el.style.display, 'Element shown').toBe('inline');

  // reset
  el.style.display = 'block';
});

test('show, hide - Node', () => {
  const el = domassist.findOne('#domassist');
  el.style.display = 'inline';

  domassist.hide(el);
  domassist.hide(el);
  expect(el.style.display, 'Element hidden').toBe('none');
  domassist.show(el);
  expect(el.style.display, 'Element shown').toBe('inline');

  // reset
  el.style.display = 'block';
});
