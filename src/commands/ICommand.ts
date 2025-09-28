// commands/ICommand.ts
export interface ICommand {
    execute(): Promise<void> | void;
    undo?(): Promise<void> | void;
  }
  