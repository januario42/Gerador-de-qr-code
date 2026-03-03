import chalk from "chalk";

const promptSchemaQRCode = [
  {
    name: "link",
    description: chalk.yellow("Digite o link para gerar o QR CODE"),
    required: true,
    conform(value) {
      try {
        const parsedUrl = new URL(value);
        return parsedUrl.protocol === "http:" || parsedUrl.protocol === "https:";
      } catch {
        return false;
      }
    },
    message: chalk.red.italic("Informe uma URL valida com http:// ou https://"),
  },
  {
    name: "type",
    description: chalk.yellow(
      "Escolha o tipo de QR Code (1 - NORMAL, 2 - PEQUENO)"
    ),
    pattern: /^[1-2]$/,
    message: chalk.red.italic("Escolha apenas entre 1 e 2"),
    required: true,
  },
];

export default promptSchemaQRCode;
