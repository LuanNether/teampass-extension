# Histórico de versões

As versões seguem o formato `MAIOR.MENOR.CORREÇÃO`:

- **CORREÇÃO** (1.5.0 → 1.5.1): conserto de erros.
- **MENOR** (1.5.0 → 1.6.0): recurso novo, sem quebrar o que já funciona.
- **MAIOR** (1.5.0 → 2.0.0): mudança que exige reconfigurar ou reinstalar.

Os pacotes de cada versão ficam em [Releases](https://github.com/LuanNether/teampass-extension/releases).

## [1.5.1] - 2026-12-25

Só o número da versão mudou. O funcionamento é o mesmo da 1.5.0.

## [1.5.0] - 2026-12-25

### Adicionado
- Versão para Safari 16.4 ou mais recente (`dist/safari`). Ainda não testada em um Mac.
- Extensões prontas para uso no repositório: `dist/chromium`, `dist/firefox` e `dist/safari`.
- Comandos de instalação para Windows e Linux em `docs/INSTALACAO.md`.
- Este histórico de versões.

### Alterado
- No Safari, copiar a senha pela lista inicia a cópia no momento do clique, como o navegador exige. Nos outros
  navegadores nada muda.

## [1.4.1] - 2026-12-25

### Segurança
- Atualização do `web-ext` e de outras ferramentas de desenvolvimento com vulnerabilidades conhecidas. O código da
  extensão não foi afetado.

## [1.4.0] - 2026-12-04

### Adicionado
- Suporte ao Firefox.

## 1.3.0

- Disponível apenas para Chromium.

## 1.2.2

### Adicionado
- Opção de manter o banco aberto sem limite de tempo (até fechar o navegador) ou por um tempo escolhido pelo usuário.

## 1.2.0

### Adicionado
- Preenchimento automático de logins.

## 1.0.0

- Primeira versão, com suporte apenas ao Chrome.

As versões anteriores à 1.4.0 não têm código nem pacotes guardados no Git. A 1.4.1 não teve pacote próprio.

[1.5.1]: https://github.com/LuanNether/teampass-extension/compare/v1.5.0...v1.5.1
[1.5.0]: https://github.com/LuanNether/teampass-extension/compare/v1.4.0...v1.5.0
[1.4.1]: https://github.com/LuanNether/teampass-extension/commit/78f35937c8ac29f4663a638fcec57699b362fae6
[1.4.0]: https://github.com/LuanNether/teampass-extension/releases/tag/v1.4.0
