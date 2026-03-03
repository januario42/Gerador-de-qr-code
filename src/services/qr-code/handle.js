import qr from "qrcode-terminal";
import chalk from "chalk";

function renderQrCode(link, isSmall) {
  return new Promise((resolve) => {
    qr.generate(link, { small: isSmall }, (qrcode) => {
      resolve(qrcode);
    });
  });
}

async function handle(result) {
  const link = result.link.trim();
  const isSmall = result.type === "2";

  const qrcode = await renderQrCode(link, isSmall);
  console.log(chalk.green("QR Code gerado com sucesso:\n"));
  console.log(qrcode);
}

export default handle;
