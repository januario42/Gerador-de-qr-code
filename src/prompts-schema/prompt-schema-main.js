import chalk from "chalk";

const promptSchemaMain = [
  {
    name: "select",
    description: chalk.yellow.bold(
      "Escolha a ferramenta (1 - QRCODE, 2 - PASSWORD, 0 - SAIR)"
    ),
    pattern: /^[0-2]$/,
    message: chalk.red.italic("Escolha apenas entre 0, 1 e 2"),
    required: true,
  },
];

export default promptSchemaMain;
