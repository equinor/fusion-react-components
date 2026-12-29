import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { SideSheet } from '../components/SideSheet';

const setFullscreenElement = (element: Element | null) => {
  Object.defineProperty(document, 'fullscreenElement', {
    configurable: true,
    value: element,
  });
  act(() => {
    document.dispatchEvent(new Event('fullscreenchange'));
  });
};

afterEach(() => {
  setFullscreenElement(null);
  cleanup();
});

describe('SideSheet header button accessible names', () => {
  it('exposes accessible names for close and full screen buttons with a title', () => {
    const onClose = vi.fn();
    render(
      <SideSheet isOpen onClose={onClose} enableFullscreen>
        <SideSheet.Title title="Details" />
        <SideSheet.Content>Body</SideSheet.Content>
      </SideSheet>,
    );

    fireEvent.click(screen.getByRole('button', { name: 'Close' }));
    expect(onClose).toHaveBeenCalledOnce();

    expect(screen.getByRole('button', { name: 'Full screen' })).toBeTruthy();

    setFullscreenElement(document.body);
    expect(screen.getByRole('button', { name: 'Exit full screen' })).toBeTruthy();

    setFullscreenElement(null);
    expect(screen.getByRole('button', { name: 'Full screen' })).toBeTruthy();
  });

  it('exposes accessible names for close and full screen buttons without a title', () => {
    const onClose = vi.fn();
    render(
      <SideSheet isOpen onClose={onClose} enableFullscreen>
        <SideSheet.Content>Body</SideSheet.Content>
      </SideSheet>,
    );

    fireEvent.click(screen.getByRole('button', { name: 'Close' }));
    expect(onClose).toHaveBeenCalledOnce();

    expect(screen.getByRole('button', { name: 'Full screen' })).toBeTruthy();

    setFullscreenElement(document.body);
    expect(screen.getByRole('button', { name: 'Exit full screen' })).toBeTruthy();
  });
});
