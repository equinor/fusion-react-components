import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { resolve } from 'node:path';
import { Snackbar } from '@equinor/eds-core-react';
import { type Browser, chromium } from 'playwright';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { ServerStyleSheet } from 'styled-components';
import { afterAll, beforeAll, describe, expect, test, vi } from 'vitest';
import { tokens } from '@equinor/eds-tokens';
import { classicColourSchemeStyles } from '../../packages/styles/src/classic-colours';
import { colourSchemeAliasDeclarations } from '../../packages/styles/src/color-scheme-aliases';
import { applyColorScheme, resolveColorScheme, type StorybookColorScheme } from './color-scheme';

const require = createRequire(import.meta.url);
const previewHead = readFileSync(new URL('./preview-head.html', import.meta.url), 'utf8');
const previewSource = readFileSync(new URL('./preview.tsx', import.meta.url), 'utf8');
// Same styles as the preview: the EDS tokens and the classic colour mapping (both injected by
// ThemeProvider).
const edsCss = readFileSync(require.resolve('@equinor/eds-tokens/css/variables'), 'utf8');
const stylesheets = `${edsCss}
[data-color-scheme] { ${colourSchemeAliasDeclarations(edsCss).join(';')}; }
${classicColourSchemeStyles()}`;
// Classic EDS 2.x components read these `var(--eds_*, <light value>)` token values.
const classicSurface = tokens.colors.ui.background__default.rgba;
const classicScrim = tokens.colors.ui.background__scrim.rgba;
const classicOverlay = tokens.colors.ui.background__overlay.rgba;
const classicWhite = tokens.colors.text.static_icons__primary_white.rgba;
const classicPrimary = tokens.colors.interactive.primary__resting.rgba;

test('preview head does not force a colour scheme', () => {
  const markup = previewHead.replace(/<!--[\s\S]*?-->/g, '');
  expect(markup).not.toMatch(/<html\b|data-color-scheme|color-scheme:|<script/);
});

test('preview defaults colour scheme to light so story pages match Storybook chrome', () => {
  expect(previewSource).toMatch(/initialGlobals:\s*\{\s*colorScheme:\s*'light'/);
  expect(previewSource).toMatch(/context\.globals\.colorScheme\s*\?\?\s*'light'/);
});

test.each([
  ['light', false, 'light'],
  ['light', true, 'light'],
  ['dark', false, 'dark'],
  ['system', false, 'light'],
  ['system', true, 'dark'],
] as const)('resolves %s with prefers dark %s to %s', (scheme, prefersDark, result) => {
  expect(resolveColorScheme(scheme, prefersDark)).toBe(result);
});

describe('applyColorScheme', () => {
  const createMatchMedia = (matches: boolean) => {
    const listeners = new Set<() => void>();
    const query = {
      matches,
      addEventListener: (_: string, listener: () => void) => listeners.add(listener),
      removeEventListener: (_: string, listener: () => void) => listeners.delete(listener),
    } as unknown as MediaQueryList;
    const change = (next: boolean) => {
      (query as { matches: boolean }).matches = next;
      for (const listener of listeners) listener();
    };
    return { matchMedia: vi.fn(() => query), change, listeners };
  };
  const createRoot = () => {
    const attributes = new Map<string, string>();
    return {
      setAttribute: (name: string, value: string) => attributes.set(name, value),
      get scheme() {
        return attributes.get('data-color-scheme');
      },
    };
  };

  test('always sets an explicit scheme and follows OS changes while system is selected', () => {
    const { matchMedia, change, listeners } = createMatchMedia(true);
    const root = createRoot();
    const stop = applyColorScheme(root as unknown as HTMLElement, 'system', matchMedia);
    expect(root.scheme).toBe('dark');
    change(false);
    expect(root.scheme).toBe('light');
    stop();
    expect(listeners.size).toBe(0);
  });

  test('ignores OS changes for an explicit scheme', () => {
    const { matchMedia, change, listeners } = createMatchMedia(false);
    const root = createRoot();
    applyColorScheme(root as unknown as HTMLElement, 'dark', matchMedia);
    change(true);
    expect(root.scheme).toBe('dark');
    expect(listeners.size).toBe(0);
  });
});

describe('EDS colours and classic components follow the toolbar colour scheme', () => {
  let browser: Browser;
  beforeAll(async () => {
    browser = await chromium.launch();
  });
  afterAll(async () => {
    await browser?.close();
  });

  /** Renders the preview body and a nested subtree the way the decorator and ThemeProvider do. */
  const render = async (scheme: StorybookColorScheme | undefined, prefers: 'light' | 'dark') => {
    const page = await browser.newPage({ colorScheme: prefers });
    try {
      await page.route('**/*', (route) => route.abort());
      const schemeAttribute = scheme
        ? ` data-color-scheme="${resolveColorScheme(scheme, prefers === 'dark')}"`
        : '';
      await page.setContent(
        `<!doctype html><html lang="en"${schemeAttribute}>` +
          `<head><style>${stylesheets}</style>${previewHead}</head>` +
          '<body><fwc-theme>' +
          '<div id="canvas" style="background-color: var(--eds-color-bg-neutral-canvas)"></div>' +
          `<div id="mapped" style="background-color: ${classicSurface}"></div>` +
          `<div id="scrim" style="background-color: ${classicScrim}"></div>` +
          `<div data-color-scheme="light" id="light-scrim" style="background-color: ${classicScrim}"></div>` +
          `<div data-color-scheme="light"><div id="nested" style="background-color: ${classicSurface}"></div></div>` +
          '<div id="surface" style="background-color: var(--eds-color-bg-neutral-surface)"></div>' +
          '<div class="sbdocs-wrapper" style="background-color: #ffffff">' +
          '<b id="docs-label">Dependencies</b>' +
          '<div class="sbdocs-preview" style="background-color: #ffffff">' +
          '<div class="docs-story" id="docs-story">Story</div>' +
          '</div></div>' +
          '</fwc-theme></body></html>',
      );
      const background = (selector: string) =>
        page.$eval(selector, (el) => getComputedStyle(el).backgroundColor);
      const color = (selector: string) =>
        page.$eval(selector, (el) => getComputedStyle(el).color);
      return {
        body: await background('body'),
        bodyColor: await color('body'),
        canvas: await background('#canvas'),
        nativeScheme: await page.$eval('body', (el) => getComputedStyle(el).colorScheme),
        mapped: await background('#mapped'),
        scrim: await background('#scrim'),
        lightScrim: await background('#light-scrim'),
        nested: await background('#nested'),
        surface: await background('#surface'),
        docsLabelColor: await color('#docs-label'),
        docsStoryBg: await background('#docs-story'),
        docsStoryColor: await color('#docs-story'),
      };
    } finally {
      await page.close();
    }
  };

  test.each([
    ['system', 'light', 'light'],
    ['system', 'dark', 'dark'],
    ['light', 'dark', 'light'],
    ['dark', 'light', 'dark'],
  ] as const)('%s with prefers-color-scheme: %s renders %s', async (scheme, prefers, result) => {
    const light = await render('light', 'light');
    const dark = await render('dark', 'dark');
    expect(light.canvas).not.toBe(dark.canvas);
    // Classic components keep their light values in light mode and follow the mapping in dark.
    expect(light.mapped).toBe(light.surface);
    expect(dark.mapped).toBe(dark.surface);
    expect(dark.nested).toBe(light.mapped);
    expect(light.scrim).toBe(light.lightScrim);
    expect(dark.lightScrim).toBe(light.lightScrim);
    expect(dark.scrim).toMatch(/\/ 0\.6\)$/);
    expect(light.body).toBe(light.surface);
    expect(dark.body).toBe(dark.surface);
    expect(dark.body).not.toBe(dark.canvas);
    expect(light.body).not.toBe(dark.body);
    // Docs prose stays dark on its light wrapper while embedded story canvases follow the scheme.
    expect(dark.docsLabelColor).toBe(light.docsLabelColor);
    expect(dark.docsLabelColor).not.toBe(dark.bodyColor);
    expect(light.docsStoryBg).toBe(light.surface);
    expect(light.docsStoryColor).toBe(light.bodyColor);
    expect(dark.docsStoryBg).toBe(dark.surface);
    expect(dark.docsStoryColor).toBe(dark.bodyColor);
    expect(await render(scheme, prefers)).toEqual(result === 'light' ? light : dark);
  });

  test.each(['light', 'dark'] as const)('uses the %s native scheme without an explicit setting', async (scheme) => {
    const system = await render(undefined, scheme);
    expect(system.nativeScheme).toBe(scheme);
    expect(system).toEqual(await render(scheme, scheme));
  });

  test('keeps canvas, panel and raised surfaces through real nested fwc-theme hosts', async () => {
    const styleRequire = createRequire(new URL('../../packages/styles/package.json', import.meta.url));
    const themeBundle = resolve(styleRequire.resolve('@equinor/fusion-wc-theme'), '../../dist/index.js');
    const page = await browser.newPage({ colorScheme: 'dark' });
    try {
      await page.route('**/*', (route) => route.abort());
      await page.setContent(
        `<style>${stylesheets}</style>
        <fwc-theme id="system">
          <fwc-theme id="light" color-scheme="light">
            <fwc-theme id="dark" color-scheme="dark">
              <fwc-theme id="inherited"></fwc-theme>
            </fwc-theme>
          </fwc-theme>
        </fwc-theme>`,
      );
      await page.addScriptTag({ path: themeBundle, type: 'module' });
      await page.evaluate(() => customElements.whenDefined('fwc-theme').then(() => undefined));
      await expect.poll(() => page.getAttribute('#dark', 'data-color-scheme')).toBe('dark');
      await expect.poll(() => page.getAttribute('#light', 'data-color-scheme')).toBe('light');
      const readSurfaces = () =>
        page.evaluate(() => {
          const surfaces = (root: Element) => {
            const swatch = document.createElement('div');
            root.append(swatch);
            const colours = ['bg-neutral-canvas', 'bg-neutral-surface', 'bg-floating'].map(
              (role) => {
                swatch.style.backgroundColor = `var(--eds-color-${role})`;
                return getComputedStyle(swatch).backgroundColor;
              },
            );
            swatch.remove();
            return colours;
          };
          return {
            root: surfaces(document.documentElement),
            system: surfaces(document.querySelector('#system')!),
            light: surfaces(document.querySelector('#light')!),
            dark: surfaces(document.querySelector('#dark')!),
            inherited: surfaces(document.querySelector('#inherited')!),
          };
        });
      const dark = await readSurfaces();
      expect(new Set(dark.system).size).toBe(3);
      expect(dark.system).toEqual(dark.root);
      expect(dark.inherited).toEqual(dark.dark);
      expect(dark.dark).toEqual(dark.root);
      expect(dark.light).not.toEqual(dark.dark);
      await page.emulateMedia({ colorScheme: 'light' });
      const light = await readSurfaces();
      expect(light.system).toEqual(dark.light);
      expect(light.light).toEqual(dark.light);
      expect(light.dark).toEqual(dark.dark);
      expect(light.inherited).toEqual(dark.dark);
    } finally {
      await page.close();
    }
  });
});

describe('classic white text stays readable on its background', () => {
  let browser: Browser;
  beforeAll(async () => {
    browser = await chromium.launch();
  });
  afterAll(async () => {
    await browser?.close();
  });

  // Same colour declarations as the classic Tooltip and contained Button.
  const overlay = `background-color: ${classicOverlay}; color: ${classicWhite}`;
  const button = `background-color: ${classicPrimary}; color: ${classicWhite}`;

  /** Returns the WCAG contrast of each element's text against its background over the page. */
  const contrasts = async (scheme: 'light' | 'dark') => {
    const sheet = new ServerStyleSheet();
    const page = await browser.newPage();
    try {
      const snackbar = renderToStaticMarkup(
        sheet.collectStyles(createElement(Snackbar, { open: true }, 'Snackbar')),
      );
      await page.route('**/*', (route) => route.abort());
      await page.setContent(
        `<!doctype html><html lang="en" data-color-scheme="${scheme}">` +
          `<head><style>${stylesheets}</style>${sheet.getStyleTags()}${previewHead}</head><body>` +
          `<div id="tooltip" role="tooltip" style="${overlay}">Tooltip</div>` +
          snackbar +
          `<button id="button" style="${button}">Button</button>` +
          `<div data-color-scheme="light"><div id="nested" role="tooltip" style="${overlay}">Tooltip</div></div>` +
          '<div id="canvas" style="background-color: var(--eds-color-bg-neutral-canvas)"></div>' +
          '<div id="panel" style="background-color: var(--eds-color-bg-neutral-surface)"></div>' +
          '<div id="raised" style="background-color: var(--eds-color-bg-floating)"></div>' +
          '<div id="link" style="color: var(--eds-color-text-link)"></div>' +
          '<div id="focus" style="color: var(--eds-color-border-focus)"></div>' +
          '</body></html>',
      );
      await page.locator('[popover]').evaluate((popover: HTMLElement) => popover.showPopover());
      return await page.evaluate(() => {
        const context = document.createElement('canvas').getContext('2d', {
          willReadFrequently: true,
        }) as CanvasRenderingContext2D;
        // Composites the colours over each other and returns the resulting relative luminance.
        const luminance = (...colours: string[]) => {
          context.clearRect(0, 0, 1, 1);
          for (const colour of colours) {
            context.fillStyle = colour;
            context.fillRect(0, 0, 1, 1);
          }
          const [r, g, b] = [...context.getImageData(0, 0, 1, 1).data].map((value) => {
            const channel = value / 255;
            return channel <= 0.03928 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
          });
          return 0.2126 * r + 0.7152 * g + 0.0722 * b;
        };
        const page = getComputedStyle(document.body).backgroundColor;
        const ratio = (a: number, b: number) => (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
        const link = luminance(getComputedStyle(document.getElementById('link')!).color);
        const focus = luminance(getComputedStyle(document.getElementById('focus')!).color);
        const snackbarAlert = document.querySelector<HTMLElement>('[role="alert"]');
        if (!snackbarAlert) throw new Error('EDS Snackbar did not render an alert');
        return Object.fromEntries(
          ['tooltip', 'snackbar', 'button', 'nested', 'canvas', 'panel', 'raised'].map((id) => {
            const element = id === 'snackbar' ? snackbarAlert : document.getElementById(id)!;
            const style = getComputedStyle(element);
            const background = luminance(page, style.backgroundColor);
            const text = luminance(page, style.backgroundColor, style.color);
            return [id, {
              contrast: ratio(text, background),
              lightText: text > background,
              linkContrast: ratio(link, background),
              focusContrast: ratio(focus, background),
            }];
          }),
        );
      });
    } finally {
      sheet.seal();
      await page.close();
    }
  };

  test.each(['light', 'dark'] as const)('%s', async (scheme) => {
    const result = await contrasts(scheme);
    for (const { contrast } of Object.values(result)) expect(contrast).toBeGreaterThanOrEqual(4.5);
    // Tooltips and snackbars are dark surfaces with light text in both schemes.
    expect(result.tooltip.lightText).toBe(true);
    expect(result.snackbar.lightText).toBe(true);
    expect(result.nested.lightText).toBe(true);
    if (scheme === 'dark') {
      for (const role of ['canvas', 'panel', 'raised']) {
        expect(result[role].linkContrast).toBeGreaterThanOrEqual(4.5);
        expect(result[role].focusContrast).toBeGreaterThanOrEqual(3);
      }
    }
  });
});
