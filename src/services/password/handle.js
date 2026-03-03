import { randomInt } from "node:crypto";
import getPasswordConfig from "../../config/password-config.js";
import permittedCharacters from "./utils/permitted-characters.js";

function handle() {
  let password = "";

  const passwordConfig = getPasswordConfig();
  const characters = permittedCharacters(passwordConfig);

  if (characters.length === 0) {
    throw new Error(
      "Nenhuma categoria de caracteres foi habilitada no arquivo .env."
    );
  }

  for (let i = 0; i < passwordConfig.length; i += 1) {
    const index = randomInt(0, characters.length);
    password += characters[index];
  }

  return password;
}

export default handle;
