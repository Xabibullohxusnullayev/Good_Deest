// utils/Logger.ts
/**
 * Simple Logger singleton.
 */
export class Logger {
    private static instance: Logger | null = null;
  
    private constructor() {}
  
    static getInstance(): Logger {
      if (!Logger.instance) Logger.instance = new Logger();
      return Logger.instance;
    }
  
    log(message: string) {
      const when = new Date().toISOString();
      console.log(`[${when}] ${message}`);
    }
  }
  