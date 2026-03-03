import prompt from "prompt";

function ask(schema) {
  return new Promise((resolve, reject) => {
    prompt.get(schema, (error, result) => {
      if (error) {
        reject(error);
        return;
      }

      resolve(result);
    });
  });
}

export { ask };
