function parseBoolean(value) {
  return String(value).toLowerCase() === "true";
}

function parsePositiveInteger(value, fallback) {
  const parsed = Number.parseInt(value, 10);
  if (!Number.isInteger(parsed) || parsed <= 0) {
    return fallback;
  }

  return parsed;
}

function getPasswordConfig() {
  return {
    length: parsePositiveInteger(process.env.PASSWORD_LENGTH, 12),
    useUppercase: parseBoolean(process.env.UPPERCASE_LETTERS),
    useLowercase: parseBoolean(process.env.LOWERCASE_LETTERS),
    useNumbers: parseBoolean(process.env.NUMBERS),
    useSpecialChars: parseBoolean(process.env.SPECIAL_CHARACTERS),
  };
}

export default getPasswordConfig;
