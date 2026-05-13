export type ViewName = 'bookmarks' | 'todo' | 'notes' | 'pomodoro' | 'settings';

export type ActionHandlerKey = 'addBookmark' | 'addTodo';

export interface ViewCommand {
  kind: 'view';
  view: ViewName;
  aliases: readonly string[];
  label: string;
  description: string;
}

export interface ActionCommand {
  kind: 'action';
  shortcut: string;
  handlerKey: ActionHandlerKey;
  argHint: string;
  label: string;
  description: string;
}

export type Command = ViewCommand | ActionCommand;

export const COMMANDS: readonly Command[] = [
  {
    kind: 'view',
    view: 'bookmarks',
    aliases: ['bookmarks', 'bookmark', 'b'],
    label: 'Bookmarks',
    description: 'Open the bookmarks view',
  },
  {
    kind: 'view',
    view: 'todo',
    aliases: ['todo', 'todos', 't'],
    label: 'Todo',
    description: 'Open the todo list',
  },
  {
    kind: 'view',
    view: 'notes',
    aliases: ['notes', 'note', 'n'],
    label: 'Notes',
    description: 'Open notes',
  },
  {
    kind: 'view',
    view: 'pomodoro',
    aliases: ['pomodoro', 'timer', 'p'],
    label: 'Pomodoro',
    description: 'Open the pomodoro timer',
  },
  {
    kind: 'view',
    view: 'settings',
    aliases: ['settings', 'config', 's'],
    label: 'Settings',
    description: 'Open settings',
  },
  {
    kind: 'action',
    shortcut: 'b',
    handlerKey: 'addBookmark',
    argHint: '<url>',
    label: 'Add bookmark',
    description: 'Save a URL to bookmarks',
  },
  {
    kind: 'action',
    shortcut: 't',
    handlerKey: 'addTodo',
    argHint: '<text>',
    label: 'Add todo',
    description: 'Quickly add a todo item',
  },
];

export const triggerHint = (command: Command): string =>
  command.kind === 'view'
    ? command.aliases[0]
    : `+${command.shortcut} ${command.argHint}`;

export const completionFor = (command: Command): string =>
  command.kind === 'view' ? command.aliases[0] : `+${command.shortcut} `;
