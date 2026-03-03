import chalk from "chalk";
import prompt from "prompt";
import promptSchemaMain from "./prompts-schema/prompt-schema-main.js";
import { ask } from "./shared/prompt.js";
import createPassword from "./services/password/create.js";
import createQRCode from "./services/qr-code/create.js";

async function main() {
  prompt.start();

  while (true) {
    const { select } = await ask(promptSchemaMain);

    if (select === "0") {
      console.log(chalk.blue("Encerrando o utilitario. Ate mais."));
      break;
    }

    if (select === "1") {
      await createQRCode();
      continue;
    }

    if (select === "2") {
      await createPassword();
      continue;
    }
  }
}

main().catch((error) => {
  console.error(chalk.red("Falha inesperada na aplicacao."));
  console.error(error.message);
  process.exitCode = 1;
});
