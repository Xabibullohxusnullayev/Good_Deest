// commands/AddDeedCommand.ts
import { ICommand } from "./ICommand";
import { Deed } from "../models/Deed";
import { DeedRepository } from "../repositories/DeedRepository";

export class AddDeedCommand implements ICommand {
  private repo = DeedRepository.getInstance();
  constructor(private deed: Deed) {}

  execute() {
    this.repo.add(this.deed);
    return;
  }

  undo() {
    this.repo.remove(this.deed.id);
  }
}
