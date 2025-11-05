import * as path from "node:path";
import { WrapperCollection } from "sugar-djs";

const commandsPath = path.join(__dirname, "./commands");

export default new WrapperCollection({
  paths: [commandsPath],
});
