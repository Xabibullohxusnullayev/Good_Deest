// repositories/DeedRepository.ts
import { Repository } from "./Repository";
import { Deed } from "../models/Deed";

/**
 * DeedRepository - Singleton. Faqat bitta instance bo'ladi.
 */
export class DeedRepository extends Repository<Deed> {
  private static instance: DeedRepository | null = null;

  private constructor() {
    super();
  }

  public static getInstance(): DeedRepository {
    if (!DeedRepository.instance) {
      DeedRepository.instance = new DeedRepository();
    }
    return DeedRepository.instance;
  }
}
