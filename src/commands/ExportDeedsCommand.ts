// commands/ExportDeedsCommand.ts
import { ICommand } from "./ICommand";
import { DeedRepository } from "../repositories/DeedRepository";
import * as fs from "fs";
import * as path from "path";

export class ExportDeedsCommand implements ICommand {
  private repo = DeedRepository.getInstance();
  constructor(private filename = "gooddeeds_export.json") {}

  execute() {
    const all = this.repo.getAll().map(d => d.toJSON());
    const filePath = path.resolve(process.cwd(), this.filename);
    fs.writeFileSync(filePath, JSON.stringify(all, null, 2), { encoding: "utf8" });
    console.log(`Exported ${all.length} deeds to ${filePath}`);
  }
}
