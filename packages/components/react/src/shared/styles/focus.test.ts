/** @vitest-environment jsdom */
import * as sass from 'sass';
import { afterAll, beforeAll, expect, it } from 'vitest';

const sheet = document.createElement('style');

beforeAll(() => {
  const source = import.meta.url;
  sheet.textContent = sass.compile(new URL('./style.kiskadee.scss', source).pathname).css;
  document.head.appendChild(sheet);
});

afterAll(() => sheet.remove());

it('shares optional focus geometry with descendants when a preset supplies only one token', () => {
  const preset = document.createElement('style');
  document.head.prepend(preset);
  try {
    for (const [rule, width, offset] of [
      ['', '2', '1'],
      ['--k-focus-width: 4', '4', '1'],
      ['--k-focus-offset: 0', '2', '0']
    ] as const) {
      preset.textContent = `:root { ${rule} }`;
      const root = getComputedStyle(document.documentElement);
      expect(root.getPropertyValue('--k-focus-width').trim()).toBe(width);
      expect(root.getPropertyValue('--k-focus-offset').trim()).toBe(offset);
    }
  } finally {
    preset.remove();
  }
});

it('keeps the panel containing block stable while retaining the shared ring', () => {
  const panel = document.createElement('div');
  panel.setAttribute('role', 'tabpanel');
  panel.className = 'k-foc';
  document.body.appendChild(panel);
  try {
    const position = getComputedStyle(panel).position;
    panel.classList.add('-f', '-k', '-a');
    expect(getComputedStyle(panel).position).toBe(position);
    expect(getComputedStyle(panel).outlineStyle).toBe('solid');
    panel.removeAttribute('role');
    expect(getComputedStyle(panel).position).toBe('relative');
  } finally {
    panel.remove();
  }
});
