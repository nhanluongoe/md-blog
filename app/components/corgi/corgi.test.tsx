import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
} from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { Corgi } from './corgi';

const pet = () => screen.getByRole('button', { name: 'Pet the corgi' });
const pose = () => pet().parentElement?.dataset.action;
const advance = (ms: number) =>
  act(() => {
    vi.advanceTimersByTime(ms);
  });

describe('Corgi', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.stubGlobal(
      'IntersectionObserver',
      class {
        constructor(private callback: IntersectionObserverCallback) {}
        observe() {
          this.callback(
            [{ isIntersecting: true } as IntersectionObserverEntry],
            this as unknown as IntersectionObserver,
          );
        }
        disconnect() {}
      },
    );
  });

  afterEach(() => {
    cleanup();
    localStorage.clear();
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
    vi.useRealTimers();
  });

  it('walks over, begs, then settles if the reader ignores him', () => {
    render(<Corgi />);
    advance(3000);
    expect(pose()).toBe('walk');
    advance(32);
    expect(pose()).toBe('tilt');
    advance(1100);
    expect(screen.getByText('Woof!')).toBeDefined();
    advance(2300);
    advance(8500);
    expect(pose()).toBe('lie');
    advance(1500);
    expect(pose()).toBe('sleep');
  });

  it.each([
    [0.1, 'bow'],
    [0.5, 'hop'],
    [0.9, 'run'],
  ] as const)('plays after a nap (random %s)', (roll, expected) => {
    render(<Corgi />);
    advance(3000);
    fireEvent.click(pet());
    expect(pose()).toBe('happy');
    advance(2000);
    expect(pose()).toBe('lie');
    advance(1500);
    expect(pose()).toBe('sleep');
    advance(45000);
    expect(pose()).toBe('yawn');
    vi.spyOn(Math, 'random').mockReturnValue(roll);
    advance(1600);
    expect(pose()).toBe(expected);
  });

  it('plays automatically without controls even if previously hidden', () => {
    localStorage.setItem('hide-reading-corgi', 'true');
    render(<Corgi />);
    fireEvent.pointerEnter(pet(), { pointerType: 'mouse' });
    expect(screen.getAllByRole('button')).toEqual([pet()]);
    fireEvent.pointerLeave(pet());
    advance(3000);
    expect(pose()).toBe('walk');
  });
});
