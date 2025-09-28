// proxy/DeedRepositoryProxy.ts
import { Deed } from "../models/Deed";
import { DeedRepository } from "../repositories/DeedRepository";
import { Logger } from "../utils/Logger";

/**
 * Proxy repository - so'rovlar oldidan Logger va kirish cheklovi qo'yadi.
 * (Masalan: read-only yoki kesh/razresheniye tekshiruvi)
 */
export class DeedRepositoryProxy {
  private repo = DeedRepository.getInstance();
  private logger = Logger.getInstance();

  constructor(private allowWrite = true) {}

  getAll() {
    this.logger.log("Proxy: getAll called");
    return this.repo.getAll();
  }

  getById(id: string) {
    this.logger.log(`Proxy: getById ${id}`);
    return this.repo.getById(id);
  }

  add(deed: Deed) {
    if (!this.allowWrite) throw new Error("Write operations are not allowed through this proxy.");
    this.logger.log(`Proxy: add ${deed.id}`);
    this.repo.add(deed);
  }

  remove(id: string) {
    if (!this.allowWrite) throw new Error("Write operations are not allowed through this proxy.");
    this.logger.log(`Proxy: remove ${id}`);
    return this.repo.remove(id);
  }
}
