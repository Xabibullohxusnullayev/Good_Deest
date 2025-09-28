// index.ts
import { DeedFactory } from "./factory/DeedFactory";
import { DeedType } from "./models/Deed";
import { AddDeedCommand } from "./commands/AddDeedCommand";
import { ListDeedsCommand } from "./commands/ListDeedsCommand";
import { RemoveDeedCommand } from "./commands/RemoveDeedCommand";
import { ExportDeedsCommand } from "./commands/ExportDeedsCommand";
import { DeedRepositoryProxy } from "./proxy/DeedRepositoryProxy";
import { Logger } from "./utils/Logger";

// Demo: qanday ishlaydi
const logger = Logger.getInstance();
logger.log("Ro'yxatim ishga tushirilmoqda...");

// Factory bilan deed yaratamiz
const d1 = DeedFactory.create("Do'stimga kitob sovg'a qildim", DeedType.CHARITY, "Yaxshi kitob berdim");
const d2 = DeedFactory.create("Qo'shniga yordam berdim", DeedType.HELP, "Darcha ta'mirlashda yordam berdim");
const d3 = DeedFactory.create("Onlayn kurs o'tdim", DeedType.TEACH, "Typescript kursini tugatdik");

// Proxy orqali Write ruxsat bilan ishlash
const repoProxy = new DeedRepositoryProxy(true);

// Commandlar
const add1 = new AddDeedCommand(d1);
const add2 = new AddDeedCommand(d2);
const add3 = new AddDeedCommand(d3);

add1.execute();
add2.execute();
add3.execute();

const list = new ListDeedsCommand();
list.execute();

// O'chirishni ko'rsatish
const removeCmd = new RemoveDeedCommand(d2.id);
removeCmd.execute();
logger.log("Removed one deed. Current list:");
list.execute();

// Undo misoli:
removeCmd.undo();
logger.log("Undo remove. List again:");
list.execute();

// Export qilamiz
const exporter = new ExportDeedsCommand("my_gooddeeds.json");
exporter.execute();

// Proxy bilan read-only misol
const readOnlyProxy = new DeedRepositoryProxy(false);
logger.log("Read-only proxy will try to get all deeds:");
console.log(readOnlyProxy.getAll().map(d => d.toJSON()));

// Agar quyidagi qator bajarilsa — xato keladi (write ruxsat yo'q)
try {
  // readOnlyProxy.add(DeedFactory.create("Test", DeedType.OTHER)); // Uncomment qilsangiz exception ko'rasiz
} catch (err) {
  console.error("Proxy write error:", (err as Error).message);
}

logger.log("Ro'yxat o'z nihoyasiga yetdi.");
