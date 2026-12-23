import { useEffect, useEffectEvent } from 'react';
import type { PenAction, PenPreferences } from '@/settings/settings.types';
import type { Marking } from './useMarking';

interface Tap {
  x: number;
  y: number;
  start: number;
  count: number;
  hold?: number;
}
interface Gesture {
  readonly tools: Marking;
  readonly move: (direction: number) => void;
  readonly action: PenAction;
  readonly left: boolean;
}
const gesture = ({ tools, move, action, left }: Gesture) => {
  switch (action) {
    case 'undo':
      tools.undo();
      break;
    case 'redo':
      tools.redo();
      break;
    case 'highlight':
      tools.choose('highlight');
      break;
    case 'eraser':
      tools.choose('eraser');
      break;
    case 'choose':
      tools.choose('select');
      break;
    case 'nothing':
      break;
    case 'turn':
      move(left ? -1 : 1);
      break;
  }
};
const tapAction = (tap: Tap, p: PenPreferences, relative: number): PenAction => {
  if (tap.count === 3) return p.threeFingerTap;
  if (tap.count === 2) return p.twoFingerTap;
  if (relative < 0.12 || relative > 0.88) return p.edgeTap;
  return 'nothing';
};
const touch = (element: HTMLElement, p: PenPreferences, act: (action: PenAction, left: boolean) => void) => {
  let tap: Tap | undefined;
  const cancel = () => {
    clearTimeout(tap?.hold);
    tap = undefined;
  };
  const start = (e: TouchEvent) => {
    const t = e.touches[0];
    cancel();
    tap = { x: t.clientX, y: t.clientY, start: e.timeStamp, count: e.touches.length };
    if (tap.count === 1)
      tap.hold = window.setTimeout(() => {
        act(p.touchHold, false);
        cancel();
      }, 550);
  };
  const move = (e: TouchEvent) => {
    const t = e.touches[0];
    if (tap && Math.hypot(t.clientX - tap.x, t.clientY - tap.y) > 10) cancel();
  };
  const end = (e: TouchEvent) => {
    if (!tap || e.touches.length) return;
    const box = element.getBoundingClientRect();
    const relative = (tap.x - box.left) / box.width;
    if (e.timeStamp - tap.start < 350) act(tapAction(tap, p, relative), relative < 0.5);
    cancel();
  };
  element.addEventListener('touchstart', start, { passive: true });
  element.addEventListener('touchmove', move, { passive: true });
  element.addEventListener('touchend', end);
  element.addEventListener('touchcancel', cancel);
  return () => {
    cancel();
    element.removeEventListener('touchstart', start);
    element.removeEventListener('touchmove', move);
    element.removeEventListener('touchend', end);
    element.removeEventListener('touchcancel', cancel);
  };
};
export const useGestures = (p: PenPreferences, tools: Marking, move: (direction: number) => void) => {
  const act = useEffectEvent((action: PenAction, left: boolean) => {
    gesture({ tools, move, action, left });
  });
  const ref = tools.containerRef;
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const stop = touch(el, p, act);
    let last = -1000;
    const pen = (e: PointerEvent) => {
      if (e.pointerType !== 'pen') return;
      if (e.button === 2 || e.button === 5) act(p.penButton, false);
      else if (e.timeStamp - last < 300) act(p.penDoubleTap, false);
      last = e.timeStamp;
    };
    el.addEventListener('pointerdown', pen);
    return () => {
      stop();
      el.removeEventListener('pointerdown', pen);
    };
  }, [ref, p]);
};
