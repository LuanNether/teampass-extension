# Histórico de versões

As versões seguem o formato `MAIOR.MENOR.CORREÇÃO`:

- **CORREÇÃO** (1.5.0 → 1.5.1): conserto de erros.
- **MENOR** (1.5.0 → 1.6.0): recurso novo, sem quebrar o que já funciona.
- **MAIOR** (1.5.0 → 2.0.0): mudança que exige reconfigurar ou reinstalar.

Os pacotes de cada versão ficam em [Releases](https://github.com/LuanNether/teampass-extension/releases).

## [1.6.2] - 2026-12-25

### Corrigido
- **Este site** não achava o item quando a página tinha um caminho (`/login`, por exemplo) que não estava no endereço
  salvo. A busca agora é pelo domínio, e os itens com a mesma porta e o mesmo caminho aparecem primeiro.
- Depois de entrar com uma senha já guardada, a extensão não oferece mais salvar outra igual. Isso acontecia com itens
  **sem usuário** e com itens preenchidos ou copiados pela busca. Se a senha mudou, ela oferece atualizar o item.
- Itens do mesmo endereço em **portas diferentes** não são mais confundidos ao salvar ou atualizar.

## [1.6.1] - 2026-12-25

### Adicionado
- Ao passar o mouse sobre os ícones de um item, o nome aparece na hora: Preencher, Usuário, Senha ou Chave privada.

### Corrigido
- O que é copiado pela extensão (senha, chave privada, usuário) sai da área de transferência depois de cerca de 30
  segundos **mesmo com o painel fechado**. Antes, a limpeza só acontecia se o painel ficasse aberto.

### Observações
- Se você copiar outra coisa nesses 30 segundos, ela também é apagada: a extensão não lê a área de transferência.
- No Chromium há uma permissão nova, `offscreen`, que não mostra aviso ao usuário.
- O histórico da área de transferência do Windows (Win+V), se estiver ligado, guarda uma cópia que a extensão não apaga.
- No Safari continua sem limpeza automática, por limite do navegador.

## [1.6.0] - 2026-12-25

### Adicionado
- Copiar a **chave privada** direto da lista ou dos detalhes do item, sem abrir o TeamPass. O botão só aparece nos
  itens que têm o campo personalizado "Chave privada" (ou "Private key") preenchido.
- Os campos personalizados do item aparecem nos detalhes, com botão de copiar. Os mascarados ficam ocultos.

### Alterado
- Visual novo, igual ao do TeamPass 3.2: cabeçalho azul, cartões arredondados e fonte do sistema, com tema claro e escuro.
- A fonte Source Sans 3 deixou de ser incluída no pacote.

### Observações
- Exige TeamPass 3.2 ou mais recente com campos personalizados ativos. Nas versões anteriores, o resto funciona como antes.
- Na aba "Este site", a extensão consulta até 5 itens para saber se têm chave. Essas consultas aparecem como
  visualização no histórico do item no TeamPass.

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

[1.6.2]: https://github.com/LuanNether/teampass-extension/compare/v1.6.1...v1.6.2
[1.6.1]: https://github.com/LuanNether/teampass-extension/compare/v1.6.0...v1.6.1
[1.6.0]: https://github.com/LuanNether/teampass-extension/compare/v1.5.1...v1.6.0
[1.5.1]: https://github.com/LuanNether/teampass-extension/compare/v1.5.0...v1.5.1
[1.5.0]: https://github.com/LuanNether/teampass-extension/compare/v1.4.0...v1.5.0
[1.4.1]: https://github.com/LuanNether/teampass-extension/commit/78f35937c8ac29f4663a638fcec57699b362fae6
[1.4.0]: https://github.com/LuanNether/teampass-extension/releases/tag/v1.4.0
