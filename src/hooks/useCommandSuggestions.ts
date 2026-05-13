import { useMemo } from 'react';
import {
  COMMANDS,
  completionFor,
  type Command,
} from '../services/commands';

export interface Suggestion {
  command: Command;
  /** Text to drop into the input when the user completes (Tab) */
  completion: string;
  /** Whether Enter should run the command immediately (false for actions still missing their argument) */
  executable: boolean;
  /** The exact string to dispatch to the command router when executing */
  executeText: string;
}

const matchesQuery = (command: Command, rawQuery: string): boolean => {
  if (!rawQuery) return true;
  const q = rawQuery.toLowerCase();

  if (command.kind === 'action') {
    if (q.startsWith('+')) {
      const rest = q.slice(1).split(/\s+/, 1)[0];
      if (!rest) return true;
      return command.shortcut.startsWith(rest) || command.label.toLowerCase().includes(rest);
    }
    return command.label.toLowerCase().includes(q);
  }

  const stripped = q.replace(/^\//, '');
  if (command.aliases.some(a => a.startsWith(stripped))) return true;
  return command.label.toLowerCase().includes(stripped);
};

const buildSuggestion = (command: Command, trimmed: string): Suggestion => {
  if (command.kind === 'view') {
    const completion = command.aliases[0];
    return { command, completion, executable: true, executeText: completion };
  }
  const argMatch = trimmed.match(/^\+\w+\s+(.+)$/);
  const arg = argMatch?.[1]?.trim();
  return {
    command,
    completion: completionFor(command),
    executable: Boolean(arg),
    executeText: arg ? `+${command.shortcut} ${arg}` : completionFor(command),
  };
};

export function useCommandSuggestions(query: string): Suggestion[] {
  return useMemo(() => {
    const trimmed = query.trim();
    return COMMANDS
      .filter(c => matchesQuery(c, trimmed))
      .map(c => buildSuggestion(c, trimmed));
  }, [query]);
}
