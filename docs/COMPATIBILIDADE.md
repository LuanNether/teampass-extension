# Compatibilidade Chromium × Firefox

Há uma única base de código em `src/`. As diferenças ficam concentradas em dois pontos:

1. `src/manifest.mjs` gera um manifest por navegador.
2. `webextension-polyfill` (`src/shared/browser.js`) unifica `chrome.*` e `browser.*` com Promises.

Não há `if (firefox)` espalhado pelo código. A interface e as funcionalidades são idênticas.

| Tema | Chromium (Chrome, Edge, Brave) | Firefox | Como o projeto trata |
|---|---|---|---|
| **Manifest V3** | Obrigatório | Suportado (usamos ≥ 140) | MV3 nos dois. Versões mínimas: Chrome 116 e Firefox 140. |
| **Background** | `background.service_worker`. O SW é encerrado após ~30 s ocioso | `background.scripts` (event page). Firefox não usa SW em extensões | O build gera um bundle IIFE único (`background.js`) que roda nos dois modelos. Nenhum estado essencial fica só em memória. |
| **Content scripts** | `scripting.executeScript` + `activeTab` | Igual (MV3) | Sem content script permanente. `inject/fill.js` é injetado só na aba ativa, após clique. A função é autocontida, como os dois navegadores exigem para `func`. |
| **Armazenamento de sessão** | `storage.session` (Chrome ≥ 102), acessível só a contextos confiáveis | `storage.session` (Firefox ≥ 115), nunca acessível a content scripts | O token JWT fica só em `storage.session`, que é apagado ao fechar o navegador. As configurações ficam em `storage.local`. A senha do usuário nunca é gravada. |
| **Permissões de host** | `optional_host_permissions` concedida por `permissions.request`; aceita porta no padrão | O pedido **precisa** ocorrer de forma síncrona no gesto do usuário; **porta no padrão não casa** | Em `options.js`, `permissions.request()` é chamado antes de qualquer `await`. Com `TEAMPASS_URL`, o domínio vai para `host_permissions`. Os padrões são sempre gerados **sem porta** (`https://host/*`), o que vale para qualquer porta nos dois navegadores (achado no teste E2E). |
| **Comunicação entre componentes** | `chrome.runtime.sendMessage`. Respostas assíncronas exigem `return true` + `sendResponse` | `browser.runtime.sendMessage` aceita retorno de Promise | O polyfill permite retornar Promise nos dois. As respostas são `{ok, data}` / `{ok:false, error}` porque objetos `Error` não atravessam o canal. O background aceita mensagens só das páginas da própria extensão. |
| **Gerenciamento de sessões** | O SW pode morrer a qualquer momento; `setTimeout` não sobrevive | A event page também é descarregada quando ociosa | O bloqueio automático usa `alarms` com horário absoluto. O token é relido de `storage.session` a cada operação. O cache de itens em memória é só otimização (60 s) e não guarda senhas. |
| **Content Security Policy** | MV3 proíbe código remoto, `eval` e inline | Mesmas regras | CSP explícita: `script-src 'self'; object-src 'none'`. HTML sem inline. Os testes verificam isso no build. |
| **Fonte padrão das páginas da extensão** | Injeta `body { font-family: <sistema>; font-size: 75% }` | Não injeta | `ui.css` redefine fonte e tamanho no `body`. |
| **`window.confirm/alert` no popup** | Funciona | **Não funciona** em popups | Confirmação implementada no DOM do popup. |
| **Clipboard** | O service worker não acessa a área de transferência | O background (event page) acessa | Cópia feita no popup. O background limpa após 30 s, mesmo com o popup fechado: no Chromium por um documento `offscreen`, no Firefox direto. |
| **Configuração gerenciada** | `storage.managed` exige `storage.managed_schema` no manifest | `storage.managed` vem do `policies.json` (`3rdparty`); a chave do manifest não é suportada | `managed_schema.json` só entra no pacote Chromium. O código de leitura é o mesmo. |
| **Identidade da extensão** | ID derivado da chave da Web Store / `.crx` | `browser_specific_settings.gecko.id` fixo | Gerado só no manifest do Firefox (`TEAMPASS_GECKO_ID`). |
| **Coleta de dados** | Declarada na listagem da Web Store | `data_collection_permissions` obrigatório no AMO | Declara `authenticationInfo` e `websiteActivity`: credenciais e URL da aba vão ao servidor TeamPass da empresa. |
| **Assinatura e distribuição** | Loja ou carregamento manual; `.crx` externo só com política em máquinas gerenciadas (Win/macOS) | Assinatura da Mozilla obrigatória no Release/Beta | Ver `docs/INSTALACAO.md`. `npm run package` gera também o zip de código-fonte exigido pelo AMO. |
| **Content script dinâmico** | `scripting.registerContentScripts` persiste entre sessões | Mesma API; **caminhos relativos são resolvidos a partir da página que chama** | O registro é feito pelo background com caminho absoluto (`/content.js`) e revalidado a cada carga do background. Só é ativado com a opção "Integração com páginas" e a permissão concedida. |
| **Estilos em páginas de terceiros** | `<style>` e `data:` podem ser bloqueados pelo CSP do site | Idem | Interface em Shadow DOM fechado com `adoptedStyleSheets` e SVG criado no DOM. Funciona nos dois navegadores. |
| **Oferta "Salvar/Atualizar" após o login** | A página nova costuma carregar depois da captura | No Firefox a página nova carrega **antes** da captura terminar | O background avisa a aba (`tabs.sendMessage`) quando a captura termina, em vez de depender da ordem. |
| **Páginas internas** | `chrome://`, Web Store bloqueados | `about:`, AMO bloqueados | `isInjectableUrl` desativa o botão "Preencher" nessas páginas. |

## Safari

O pacote `dist/safari` usa a mesma base de código (Safari 16.4 ou mais recente). As diferenças abaixo vêm
da documentação da Apple e dos dados de compatibilidade da MDN; **falta validar em um Mac**.

| Tema | Safari | Como o projeto trata |
|---|---|---|
| **Background** | Aceita `background.scripts` e `service_worker` | Usa `background.scripts` (event page), como no Firefox. |
| **Clipboard** | Só aceita a cópia iniciada dentro do gesto do usuário | `shared/clipboard.js` inicia a cópia no clique e entrega a senha quando ela chega do servidor. A limpeza após 30 s não é possível, e o popup avisa. |
| **Configuração gerenciada** | `storage.managed` não existe | A leitura falha sem erro e valem as Opções. Para fixar o servidor, use `TEAMPASS_URL`. |
| **Permissão para todos os sites** | O Safari ainda pode perguntar site por site | A "Integração com páginas" pode pedir autorização em cada site visitado. |
| **Badge** | A cor de fundo é ignorada | Só muda a aparência; a contagem aparece. |
| **Distribuição** | Dentro de um aplicativo (Xcode ou App Store Connect) | Ver a seção 5 de `docs/INSTALACAO.md`. |

## Checklist de homologação (manual)

Repita em Chrome, Chromium e Firefox (e, se possível, Edge, Brave e Safari):

1. Instalar o pacote, abrir Opções, salvar URL e chave e aceitar a permissão.
2. Entrar no popup. Credencial errada deve mostrar "Usuário, senha ou chave de API inválidos".
3. Em um site cadastrado: o item aparece em "Para este site", o badge mostra a contagem e **Preencher** funciona.
4. Preencher em um domínio diferente do item: deve aparecer a confirmação.
5. Copiar usuário, senha e chave privada (colar e conferir as quebras de linha).
6. Buscar por termo acentuado e sem acento.
7. Clicar em **Bloquear** e verificar que a sessão é encerrada.
8. Esperar o tempo de inatividade (configure 1 min) e verificar o bloqueio automático.
9. Fechar e reabrir o navegador: a sessão não deve persistir.
10. Chromium: em `chrome://serviceworker-internals`, parar o SW e verificar que a sessão continua válida.
11. Pastas: abrir subpastas e conferir as contagens.
12. Criar item pelo popup (com senha gerada) e conferir no TeamPass.
13. Ativar "Integração com páginas": ícone nos campos, preencher pelo menu, enviar uma senha nova e salvar ou atualizar pela barra.
