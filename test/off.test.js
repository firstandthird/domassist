import domassist from '../domassist.js';
import { test, expect, vi } from 'vitest';

test('Events - off single element preserves other listeners', () => {
  const el = domassist.findOne('#domassist');
  const registered = vi.fn();
  const other = vi.fn();
  domassist.on(el, 'click', registered);
  el.addEventListener('click', other);
  domassist.off(el, 'click');
  el.click();
  expect(registered).not.toHaveBeenCalled();
  expect(other).toHaveBeenCalledOnce();
});

test('Events - off multiple elements', () => {
  const el = domassist.findOne('#domassist');
  el.innerHTML = '<button></button><button></button><button></button><button></button>';
  const links = domassist.find('button', el);
  const registered = vi.fn();
  domassist.on(links, 'click', registered);
  links.forEach(item => item.click());
  expect(registered).toHaveBeenCalledTimes(4);
  registered.mockClear();
  domassist.off(links, 'click');
  links.forEach(item => item.click());
  expect(registered).not.toHaveBeenCalled();
});
