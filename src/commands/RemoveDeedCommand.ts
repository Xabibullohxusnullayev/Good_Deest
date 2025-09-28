// commands/RemoveDeedCommand.ts
import { ICommand } from "./ICommand";
import { DeedRepository } from "../repositories/DeedRepository";
import { Deed } from "../models/Deed";

export class RemoveDeedCommand implements ICommand {
  private repo = DeedRepository.getInstance();
  private backup?: Deed;

  constructor(private id: string) {}

  execute() {
    const existing = this.repo.getById(this.id);
    if (!existing) {
      throw new Error("Deed not found");
    }
    this.backup = existing;
    this.repo.remove(this.id);
  }

  undo() {
    if (this.backup) {
      this.repo.add(this.backup);
    }
  }
}
