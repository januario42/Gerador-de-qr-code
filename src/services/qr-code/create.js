import promptSchemaQRCode from "../../prompts-schema/prompt-schema-qrcode.js";
import { ask } from "../../shared/prompt.js";
import handle from "./handle.js";

async function createQRCode() {
  const result = await ask(promptSchemaQRCode);
  await handle(result);
}

export default createQRCode;
