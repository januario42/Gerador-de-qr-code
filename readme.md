# Gerador de QR Code e Senhas

Projeto desenvolvido como **desafio da DIO (Digital Innovation One)**.

CLI em Node.js para duas utilidades:

- Gerar QR Code no terminal.
- Gerar senha aleatoria com configuracao via `.env`.

## Requisitos

- Node.js 20+ (recomendado).

## Instalacao

```bash
npm install
```

## Configuracao

Copie `.env.example` para `.env` e ajuste:

```env
UPPERCASE_LETTERS=true
LOWERCASE_LETTERS=true
NUMBERS=true
SPECIAL_CHARACTERS=true
PASSWORD_LENGTH=12
```

## Execucao

```bash
npm start
```

## Scripts

- `npm start`: inicia o CLI.
- `npm run dev`: inicia com watch.
- `npm run check`: validacao de sintaxe do entrypoint.

## Estrutura

```txt
src/
  config/
  prompts-schema/
  services/
  shared/
```
