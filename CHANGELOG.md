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

## [1.4.0] - 2026-12-25

Primeira versão publicada em Releases, com o código de 2026-12-04.

### Adicionado
- Extensão para Chrome, Chromium, Edge e Firefox: credenciais do site, pastas, busca, criação e edição de itens,
  gerador de senhas e integração opcional com páginas.
- Compatibilidade com TeamPass 3.1.4, 3.1.7 e 3.2.

### Segurança
- Atualização do `web-ext` e de outras ferramentas de desenvolvimento com vulnerabilidades conhecidas. O código da
  extensão não foi afetado.

[1.5.1]: https://github.com/LuanNether/teampass-extension/compare/v1.5.0...v1.5.1
[1.5.0]: https://github.com/LuanNether/teampass-extension/compare/v1.4.0...v1.5.0
[1.4.0]: https://github.com/LuanNether/teampass-extension/releases/tag/v1.4.0
