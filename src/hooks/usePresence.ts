import { useEffect, useState } from 'react';

/**
 * Keeps a component mounted through its exit transition.
 * Single responsibility: bridge a boolean `active` to mount/visible flags
 * the consumer can use to drive CSS transitions without losing the
 * exit animation when the element unmounts.
 *
 * Returns:
 *  - mounted: include the element in the DOM
 *  - visible: apply "active" styles (transitions true ↔ false)
 */
export function usePresence(active: boolean, exitMs = 200) {
  const [mounted, setMounted] = useState(active);
  const [visible, setVisible] = useState(false);
  const [prevActive, setPrevActive] = useState(active);

  // Adjust state during render when `active` flips so we never call setState
  // synchronously from inside the effect body.
  if (active !== prevActive) {
    setPrevActive(active);
    if (active) setMounted(true);
    else setVisible(false);
  }

  useEffect(() => {
    if (active && mounted) {
      const id = requestAnimationFrame(() => setVisible(true));
      return () => cancelAnimationFrame(id);
    }
    if (!active && mounted) {
      const id = setTimeout(() => setMounted(false), exitMs);
      return () => clearTimeout(id);
    }
  }, [active, mounted, exitMs]);

  return { mounted, visible };
}
