// factory/DeedFactory.ts
import { Deed, DeedType } from "../models/Deed";

/**
 * Simple factory that creates Deed obyektlarini qaytaradi.
 */
export class DeedFactory {
  static create(title: string, type: DeedType, description?: string): Deed {
    const id = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2,8)}`;
    return new Deed(id, title, type, description);
  }
}
