import React from 'react';
// @ts-ignore
import raf from 'rc-util/lib/raf';

/**
 * Callback will only execute last one for each raf
 */
export default function useRafDebounce(callback: () => void) {
  const executeRef = React.useRef(false);
  const rafRef = React.useRef<number | null>(null);

  const wrapperCallback = React.useCallback(callback, []);

  return () => {
    if (executeRef.current) {
      return;
    }

    executeRef.current = true;
    wrapperCallback();

    rafRef.current = raf(() => {
      executeRef.current = false;
    });
  };
}