// models/Deed.ts
export enum DeedType {
    CHARITY = "CHARITY",
    HELP = "HELP",
    TEACH = "TEACH",
    OTHER = "OTHER"
  }
  
  export interface IDeed {
    id: string;
    title: string;
    description?: string;
    type: DeedType;
    createdAt: Date;
  }
  
  /**
   * Deed sinfi - getter / setter va kichik validatsiya bilan.
   */
  export class Deed implements IDeed {
    private _id: string;
    private _title: string;
    private _description?: string;
    private _type: DeedType;
    private _createdAt: Date;
  
    constructor(id: string, title: string, type: DeedType, description?: string) {
      this._id = id;
      this._title = title;
      this._type = type;
      this._description = description;
      this._createdAt = new Date();
    }
  
    get id() { return this._id; }
  
    get title() { return this._title; }
    set title(value: string) {
      if (!value || value.trim().length < 3) throw new Error("Title must be at least 3 characters.");
      this._title = value;
    }
  
    get description() { return this._description; }
    set description(val: string | undefined) { this._description = val; }
  
    get type() { return this._type; }
    set type(t: DeedType) { this._type = t; }
  
    get createdAt() { return this._createdAt; }
  
    toJSON() {
      return {
        id: this.id,
        title: this.title,
        description: this.description,
        type: this.type,
        createdAt: this.createdAt.toISOString()
      };
    }
  }
  