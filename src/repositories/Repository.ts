// repositories/Repository.ts
/**
 * Generic repository — yengil, in-memory.
 * CRUD operatsiyalarni beradi.
 */
export class Repository<T extends { id: string }> {
    protected items: Map<string, T> = new Map();
  
    getAll(): T[] {
      return Array.from(this.items.values());
    }
  
    getById(id: string): T | undefined {
      return this.items.get(id);
    }
  
    add(item: T): void {
      this.items.set(item.id, item);
    }
  
    remove(id: string): boolean {
      return this.items.delete(id);
    }
  
    clear(): void {
      this.items.clear();
    }
  }
  