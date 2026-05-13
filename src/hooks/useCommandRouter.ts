import { useCallback } from 'react';
import { COMMANDS, type ActionHandlerKey, type ViewName } from '../services/commands';

type View = ViewName | null;

type ActionHandlers = Partial<Record<ActionHandlerKey, (argument: string) => void>>;

/**
 * Custom hook for routing text commands to views
 * @param setActiveView - Function to update active view
 * @param actionHandlers - Optional handlers for action commands
 * @returns Command handler function
 */
export function useCommandRouter(
  setActiveView: (view: View) => void,
  actionHandlers?: ActionHandlers
) {
  const handleCommand = useCallback((cmd: string): boolean => {
    const trimmed = cmd.trim();

    // Action commands: +<shortcut> <argument>
    const actionMatch = trimmed.match(/^\+(\w+)\s+(.+)$/);
    if (actionMatch) {
      const [, shortcut, argument] = actionMatch;
      const action = COMMANDS.find(
        (c): c is Extract<typeof c, { kind: 'action' }> =>
          c.kind === 'action' && c.shortcut === shortcut.toLowerCase()
      );
      const handler = action ? actionHandlers?.[action.handlerKey] : undefined;
      if (handler) {
        handler(argument.trim());
        return true;
      }
    }

    // View navigation: bare word or /word
    const word = trimmed.replace(/^\//, '').toLowerCase();
    const route = COMMANDS.find(
      (c): c is Extract<typeof c, { kind: 'view' }> =>
        c.kind === 'view' && c.aliases.includes(word)
    );
    if (route) {
      setActiveView(route.view);
      return true;
    }

    return false;
  }, [setActiveView, actionHandlers]);

  return { handleCommand };
}
