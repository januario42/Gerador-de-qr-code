function permittedCharacters(config) {
  const permitted = [];

  if (config.useUppercase) permitted.push(..."ABCDEFGHIJKLMNOPQRSTUVWXYZ");
  if (config.useLowercase) permitted.push(..."abcdefghijklmnopqrstuvwxyz");
  if (config.useNumbers) permitted.push(..."0123456789");
  if (config.useSpecialChars) permitted.push(..."!@#$%^&*()-_");

  return permitted;
}

export default permittedCharacters;
