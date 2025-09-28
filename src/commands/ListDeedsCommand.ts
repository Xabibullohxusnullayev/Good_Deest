// commands/ListDeedsCommand.ts
import { ICommand } from "./ICommand";
import { DeedRepository } from "../repositories/DeedRepository";

export class ListDeedsCommand implements ICommand {
  private repo = DeedRepository.getInstance();

  execute() {
    const all = this.repo.getAll();
    if (all.length === 0) {
      console.log("Hech qanday good deed yo'q.");
      return;
    }
    console.log("Good deeds:");
    for (const d of all) {
      console.log(JSON.stringify(d.toJSON(), null, 2));
    }
  }
}
