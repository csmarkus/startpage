import { useCallback, useState, type KeyboardEvent } from 'react';

/**
 * Tracks a cursor over a list and handles ArrowUp/ArrowDown.
 * Single responsibility: keyboard-driven selection state.
 * Enter/Tab/Escape are intentionally left to the caller — their meaning
 * depends on what's in the list.
 */
export function useSuggestionNavigation(itemCount: number) {
  const [rawIndex, setRawIndex] = useState(0);
  const selectedIndex = itemCount === 0 ? 0 : Math.min(rawIndex, itemCount - 1);

  const handleKeyDown = useCallback((e: KeyboardEvent): boolean => {
    if (itemCount === 0) return false;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setRawIndex(i => (i + 1) % itemCount);
      return true;
    }
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      setRawIndex(i => (i - 1 + itemCount) % itemCount);
      return true;
    }
    return false;
  }, [itemCount]);

  return { selectedIndex, setSelectedIndex: setRawIndex, handleKeyDown };
}
