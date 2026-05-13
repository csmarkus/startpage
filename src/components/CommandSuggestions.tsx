import { triggerHint } from '../services/commands';
import type { Suggestion } from '../hooks/useCommandSuggestions';

interface CommandSuggestionsProps {
  suggestions: Suggestion[];
  selectedIndex: number;
  onHover: (index: number) => void;
  onSelect: (index: number) => void;
}

const suggestionKey = (s: Suggestion): string =>
  s.command.kind === 'view' ? `view:${s.command.view}` : `action:${s.command.shortcut}`;

const CommandSuggestions = ({
  suggestions,
  selectedIndex,
  onHover,
  onSelect,
}: CommandSuggestionsProps) => {
  if (suggestions.length === 0) return null;

  return (
    <ul role="listbox" className="max-h-72 overflow-y-auto py-1">
      {suggestions.map((s, i) => {
        const isSelected = i === selectedIndex;
        return (
          <li
            key={suggestionKey(s)}
            role="option"
            aria-selected={isSelected}
            onMouseEnter={() => onHover(i)}
            onMouseDown={(e) => {
              e.preventDefault();
              onSelect(i);
            }}
            className={`flex items-center justify-between gap-4 px-4 py-2 cursor-pointer transition-colors ${
              isSelected
                ? 'bg-zinc-100 dark:bg-zinc-800'
                : 'hover:bg-zinc-50 dark:hover:bg-zinc-800/50'
            }`}
          >
            <div className="min-w-0 flex-1">
              <div className="text-sm font-medium text-zinc-900 dark:text-zinc-100 truncate">
                {s.command.label}
              </div>
              <div className="text-xs text-zinc-500 dark:text-zinc-400 truncate">
                {s.command.description}
              </div>
            </div>
            <kbd className="shrink-0 rounded border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-1.5 py-0.5 font-mono text-xs text-zinc-500 dark:text-zinc-400">
              {triggerHint(s.command)}
            </kbd>
          </li>
        );
      })}
    </ul>
  );
};

export default CommandSuggestions;
